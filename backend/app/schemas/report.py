from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from datetime import datetime
from .quiz import Citation

class TopicGapResultResponse(BaseModel):
    id: str
    topic_id: str
    topic_name: str
    attempted_count: int
    correct_count: int
    accuracy_pct: float
    status: str                                      
    diagnostic_reason: Optional[str] = None
    priority_score: float
    exam_weightage: float
    past_paper_frequency: int
    citations: Optional[List[Citation]] = []

    class Config:
        from_attributes = True

class GapReportResponse(BaseModel):
    id: str
    user_id: str
    attempt_id: Optional[str] = None
    created_at: datetime
    summary: Optional[Dict[str, Any]] = None
    topic_results: List[TopicGapResultResponse]
    weak_count: int
    medium_count: int
    strong_count: int
    not_assessed_count: int

    class Config:
        from_attributes = True

class RevisionTaskResponse(BaseModel):
    id: str
    topic_id: Optional[str] = None
    topic_name: Optional[str] = None
    scheduled_day: int
    task_title: str
    task_description: Optional[str] = None
    duration_minutes: int
    status: str

    class Config:
        from_attributes = True

class RevisionPlanResponse(BaseModel):
    id: str
    user_id: str
    gap_report_id: Optional[str] = None
    days_remaining: int
    daily_available_minutes: int
    is_active: bool
    created_at: datetime
    tasks: List[RevisionTaskResponse]

    class Config:
        from_attributes = True

class RevisionPlanGenerateRequest(BaseModel):
    days_remaining: int = 7
    daily_available_hours: float = 2.0

class TaskStatusUpdate(BaseModel):
    status: str                                   

class ProgressOverviewResponse(BaseModel):
    total_quizzes_taken: int
    overall_accuracy_pct: float
    weak_topics_count: int
    medium_topics_count: int
    strong_topics_count: int
    not_assessed_count: int
    latest_attempt_date: Optional[datetime] = None
    score_history: List[Dict[str, Any]]
    topic_accuracies: List[Dict[str, Any]]
    active_plan_tasks: List[RevisionTaskResponse]

class TutorAskRequest(BaseModel):
    topic_id: Optional[str] = None
    question: str

class TutorAskResponse(BaseModel):
    answer: str
    citations: List[Citation]
    is_grounded: bool
    context_chunks_used: int
