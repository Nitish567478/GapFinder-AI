import os
import re
from typing import List, Dict, Any, Tuple
import pymupdf

class IngestionError(Exception):
    pass

def extract_text_from_file(file_path: str, filename: str) -> List[Dict[str, Any]]:
    """
    Extracts text page by page with metadata.
    Returns a list of dicts: [{"page_number": int, "content": str, "section_heading": str}]
    """
    ext = os.path.splitext(filename)[1].lower()
    
    if ext == ".txt":
        try:
            with open(file_path, "r", encoding="utf-8", errors="replace") as f:
                text = f.read()
            if not text.strip():
                raise IngestionError("The uploaded TXT file is empty.")
            
                                                                                          
            return [{
                "page_number": 1,
                "content": text.strip(),
                "section_heading": detect_heading(text[:200])
            }]
        except Exception as e:
            if isinstance(e, IngestionError):
                raise
            raise IngestionError(f"Failed to read TXT file: {str(e)}")
            
    elif ext == ".pdf":
        try:
            doc = pymupdf.open(file_path)
            if doc.page_count == 0:
                raise IngestionError("The uploaded PDF has 0 pages.")
                
            pages_data = []
            total_text_length = 0
            
            for page_idx in range(doc.page_count):
                page = doc.load_page(page_idx)
                page_text = page.get_text("text").strip()
                total_text_length += len(page_text)
                
                heading = detect_heading(page_text)
                pages_data.append({
                    "page_number": page_idx + 1,
                    "content": page_text,
                    "section_heading": heading
                })
                
            if total_text_length < 20:
                raise IngestionError(
                    "This PDF contains no extractable text. It may be a scanned document or image-only PDF, which requires OCR."
                )
                
            return pages_data
        except Exception as e:
            if isinstance(e, IngestionError):
                raise
            raise IngestionError(f"Failed to parse PDF document: {str(e)}")
    else:
        raise IngestionError(f"Unsupported file format '{ext}'. Only PDF (.pdf) and Plain Text (.txt) files are supported.")

def detect_heading(text: str) -> str:
    """Heuristic to extract prominent first line or header as section heading."""
    lines = [line.strip() for line in text.split("\n") if line.strip()]
    for line in lines[:3]:
                                                      
        if 3 < len(line) < 70 and not line.endswith("."):
            return line
    return lines[0][:60] if lines else "General Content"
