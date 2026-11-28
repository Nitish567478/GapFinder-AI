from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class TopicCreate(BaseModel):
    name: str
    parent_topic_id: Optional[str] = None
    description: Optional[str] = None
    past_paper_frequency: Optional[int] = 0
    exam_weightage: Optional[float] = 1.0

class TopicUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    exam_weightage: Optional[float] = None
    parent_topic_id: Optional[str] = None

class PastPaperQuestionResponse(BaseModel):
    id: str
    document_id: str
    topic_id: Optional[str] = None
    question_text: str
    page_number: Optional[int] = None
    mapping_confidence: float

    class Config:
        from_attributes = True

class TopicResponse(BaseModel):
    id: str
    user_id: str
    name: str
    parent_topic_id: Optional[str] = None
    description: Optional[str] = None
    past_paper_frequency: int
    exam_weightage: float
    created_at: datetime
    subtopics: Optional[List['TopicResponse']] = []

    class Config:
        from_attributes = True

class PastPaperMapRequest(BaseModel):
    document_id: Optional[str] = None
