from typing import List, Dict, Any

def chunk_pages_data(
    pages_data: List[Dict[str, Any]],
    user_id: str,
    document_id: str,
    filename: str,
    doc_type: str,
    chunk_size: int = 700,
    chunk_overlap: int = 150
) -> List[Dict[str, Any]]:
    """
    Splits page-by-page extracted content into overlapping chunks.
    Preserves page_number, filename, doc_type, user_id, document_id, section_heading.
    """
    chunks = []
    chunk_index = 0

    for page in pages_data:
        page_num = page["page_number"]
        content = page["content"]
        heading = page.get("section_heading", "Section")
        
        if not content.strip():
            continue
            
        start = 0
        text_len = len(content)
        
        while start < text_len:
            end = start + chunk_size
            chunk_text = content[start:end].strip()
            
            if chunk_text:
                chunks.append({
                    "user_id": user_id,
                    "document_id": document_id,
                    "filename": filename,
                    "doc_type": doc_type,
                    "chunk_index": chunk_index,
                    "content": chunk_text,
                    "page_number": page_num,
                    "section_heading": heading,
                })
                chunk_index += 1
                
            if end >= text_len:
                break
                
            start += (chunk_size - chunk_overlap)
            
    return chunks
