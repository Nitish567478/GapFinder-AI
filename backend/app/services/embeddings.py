import os
import json
import hashlib
from typing import List, Dict, Any, Optional
import chromadb
from chromadb.config import Settings as ChromaSettings
from chromadb.api.types import Documents, EmbeddingFunction, Embeddings
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from ..config import settings

class LocalEmbeddingFunction(EmbeddingFunction[Documents]):
    """Deterministic local embedding function that requires zero external network downloads."""
    def __init__(self, dim: int = 128):
        self.dim = dim

    def name(self) -> str:
        return "local_hash_embedding"

    def __call__(self, input: Documents) -> Embeddings:
        embeddings = []
        for text in input:
            vec = [0.0] * self.dim
            words = text.lower().split()
            if not words:
                embeddings.append(vec)
                continue
            for w in words:
                h = int(hashlib.md5(w.encode('utf-8')).hexdigest(), 16) % self.dim
                vec[h] += 1.0
            norm = sum(x*x for x in vec) ** 0.5
            if norm > 0:
                vec = [x / norm for x in vec]
            embeddings.append(vec)
        return embeddings

class VectorStore:
    """
    Robust Persistent Vector Store for GapFinder AI.
    Uses ChromaDB client with local embedding function, persistent local disk storage,
    and strict student user_id isolation.
    """
    def __init__(self):
        self.persist_directory = settings.VECTOR_STORE_PATH
        os.makedirs(self.persist_directory, exist_ok=True)
        self.persist_file = os.path.join(self.persist_directory, "vector_chunks.json")
        
                                                                                                 
        self.client = chromadb.Client(ChromaSettings(anonymized_telemetry=False, is_persistent=False))
        self.embedding_fn = LocalEmbeddingFunction()
        self.collection = self.client.get_or_create_collection(
            name="gapfinder_materials",
            embedding_function=self.embedding_fn,
            metadata={"hnsw:space": "cosine"}
        )
        
                                                                
        self.cached_chunks: Dict[str, Dict[str, Any]] = {}
        self._load_from_disk()

    def _load_from_disk(self):
        if os.path.exists(self.persist_file):
            try:
                with open(self.persist_file, "r", encoding="utf-8") as f:
                    data = json.load(f)
                    if isinstance(data, dict):
                        self.cached_chunks = data
                        
                        ids = []
                        docs = []
                        metas = []
                        for cid, item in self.cached_chunks.items():
                            ids.append(cid)
                            docs.append(item["content"])
                            metas.append(item["metadata"])
                        
                        if ids:
                            self.collection.upsert(
                                ids=ids,
                                documents=docs,
                                metadatas=metas
                            )
            except Exception as e:
                print(f"[VectorStore] Disk load notice: {e}")

    def _save_to_disk(self):
        try:
            with open(self.persist_file, "w", encoding="utf-8") as f:
                json.dump(self.cached_chunks, f, ensure_ascii=False, indent=2)
        except Exception as e:
            print(f"[VectorStore] Disk save error: {e}")

    def add_chunks(self, chunks: List[Dict[str, Any]]) -> List[str]:
        if not chunks:
            return []

        ids = []
        documents = []
        metadatas = []

        for c in chunks:
            chunk_id = f"{c['document_id']}_{c['chunk_index']}"
            ids.append(chunk_id)
            documents.append(c["content"])
            meta = {
                "user_id": str(c["user_id"]),
                "document_id": str(c["document_id"]),
                "filename": str(c["filename"]),
                "doc_type": str(c["doc_type"]),
                "chunk_index": int(c["chunk_index"]),
                "page_number": int(c.get("page_number", 1) or 1),
                "section_heading": str(c.get("section_heading", "") or ""),
            }
            metadatas.append(meta)
            self.cached_chunks[chunk_id] = {
                "content": c["content"],
                "metadata": meta
            }

        try:
            self.collection.upsert(
                ids=ids,
                documents=documents,
                metadatas=metadatas
            )
        except Exception as e:
            print(f"[VectorStore] Upsert notice: {e}")

        self._save_to_disk()
        return ids

    def search(
        self,
        query: str,
        user_id: str,
        doc_type: Optional[str] = None,
        top_k: int = 4
    ) -> List[Dict[str, Any]]:
        """
        Stage A Retrieval:
        Filters strictly by authenticated student user_id and optional doc_type.
        Returns top_k chunks with content, metadata, and relevance_score.
        """
        user_chunks = [
            (cid, item["content"], item["metadata"])
            for cid, item in self.cached_chunks.items()
            if item["metadata"].get("user_id") == str(user_id)
            and (not doc_type or item["metadata"].get("doc_type") == doc_type)
        ]

        if not user_chunks:
            return []

                              
        matched_chunks = []
        try:
            where_filter = {"user_id": str(user_id)}
            if doc_type:
                where_filter = {"$and": [{"user_id": str(user_id)}, {"doc_type": doc_type}]}

            res = self.collection.query(
                query_texts=[query],
                n_results=min(top_k, len(user_chunks)),
                where=where_filter,
                include=["documents", "metadatas", "distances"]
            )
            if res and "documents" in res and res["documents"] and res["documents"][0]:
                for doc, meta, dist in zip(res["documents"][0], res["metadatas"][0], res["distances"][0]):
                    matched_chunks.append({
                        "content": doc,
                        "metadata": meta,
                        "distance": dist,
                        "relevance_score": max(0.0, 1.0 - (dist if dist is not None else 0.5))
                    })
                return matched_chunks
        except Exception:
            pass

                                                                                           
        corpus = [query] + [c[1] for c in user_chunks]
        try:
            vectorizer = TfidfVectorizer(stop_words='english')
            tfidf_matrix = vectorizer.fit_transform(corpus)
            similarities = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:])[0]
            
            scored_chunks = []
            for idx, score in enumerate(similarities):
                cid, content, meta = user_chunks[idx]
                scored_chunks.append({
                    "content": content,
                    "metadata": meta,
                    "distance": float(1.0 - score),
                    "relevance_score": float(score)
                })

            scored_chunks.sort(key=lambda x: x["relevance_score"], reverse=True)
            return scored_chunks[:top_k]
        except Exception:
            return [
                {
                    "content": c[1],
                    "metadata": c[2],
                    "distance": 0.5,
                    "relevance_score": 0.5
                }
                for c in user_chunks[:top_k]
            ]

    def delete_document(self, document_id: str, user_id: str):
        keys_to_delete = [
            cid for cid, item in self.cached_chunks.items()
            if item["metadata"].get("user_id") == str(user_id)
            and item["metadata"].get("document_id") == str(document_id)
        ]
        for k in keys_to_delete:
            del self.cached_chunks[k]

        try:
            if keys_to_delete:
                self.collection.delete(ids=keys_to_delete)
        except Exception:
            pass

        self._save_to_disk()

vector_store = VectorStore()
