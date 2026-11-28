import json
from typing import List, Dict, Any, Optional, Tuple
from ..config import settings
from .embeddings import vector_store

INSUFFICIENT_CONTEXT_MESSAGE = "The uploaded study material does not contain enough information to answer this question."

class RAGEngine:
    """
    Strict Two-Stage RAG Pipeline.
    Stage A: Document Retrieval strictly isolated by user_id and doc_type.
    Stage B: Grounded Generation restricted strictly to retrieved context.
    """

    def stage_a_retrieve(
        self,
        query: str,
        user_id: str,
        doc_type: Optional[str] = None,
        top_k: int = 4,
        min_relevance: float = 0.05
    ) -> List[Dict[str, Any]]:
        """
        Stage A: Searches vector store for relevant chunks belonging to user_id.
        """
        results = vector_store.search(
            query=query,
            user_id=user_id,
            doc_type=doc_type,
            top_k=top_k
        )

        filtered = [c for c in results if c["relevance_score"] >= min_relevance]
        return filtered

    def stage_b_generate(
        self,
        system_instruction: str,
        prompt: str,
        retrieved_chunks: List[Dict[str, Any]],
        response_schema_name: Optional[str] = None
    ) -> Tuple[Optional[str], List[Dict[str, Any]]]:
        """
        Stage B: Calls LLM strictly with retrieved context.
        Returns (generated_text, list_of_citations).
        If retrieved_chunks is empty, refuses to generate.
        """
        if not retrieved_chunks:
            return INSUFFICIENT_CONTEXT_MESSAGE, []

                                                         
        context_lines = []
        citations = []
        for idx, chunk in enumerate(retrieved_chunks):
            meta = chunk["metadata"]
            citation = {
                "filename": meta.get("filename", "Unknown Document"),
                "page_number": int(meta.get("page_number", 1) or 1),
                "section_heading": meta.get("section_heading", "Section")
            }
            if citation not in citations:
                citations.append(citation)

            context_lines.append(
                f"[Source: {citation['filename']}, Page {citation['page_number']}]\n{chunk['content']}\n"
            )

        context_str = "\n".join(context_lines)

        full_prompt = f"""{system_instruction}

MANDATORY RULES:
1. Rely ONLY on the provided RETRIEVED CONTEXT below.
2. DO NOT use external knowledge, ungrounded speculation, or general training facts.
3. Every fact, statement, question, or explanation must be directly traceable to the source context.
4. If the RETRIEVED CONTEXT does not contain enough information, respond exactly with:
"{INSUFFICIENT_CONTEXT_MESSAGE}"

RETRIEVED CONTEXT:
{context_str}

USER REQUEST:
{prompt}
"""

        if settings.GEMINI_API_KEY:
            try:
                import google.generativeai as genai
                genai.configure(api_key=settings.GEMINI_API_KEY)
                model = genai.GenerativeModel(
                    "gemini-2.5-flash",
                    generation_config={"temperature": 0.2}
                )
                response = model.generate_content(full_prompt)
                return response.text.strip(), citations
            except Exception as e:
                print(f"[RAGEngine] Gemini call error: {e}")

                                                                             
        return None, citations

rag_engine = RAGEngine()
