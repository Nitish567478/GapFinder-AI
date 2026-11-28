from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class DocumentResponse(BaseModel):
    id: str
    user_id: str
    filename: str
    doc_type: str
    status: str
    chunk_count: Optional[int] = 0
    created_at: datetime

    class Config:
        from_attributes = True

class DocumentChunkResponse(BaseModel):
    id: str
    document_id: str
    chunk_index: int
    content: str
    page_number: Optional[int] = None
    section_heading: Optional[str] = None

    class Config:
        from_attributes = True
