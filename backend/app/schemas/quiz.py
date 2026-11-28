from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from datetime import datetime

class Citation(BaseModel):
    filename: str
    page_number: Optional[int] = None
    section_heading: Optional[str] = None

class QuestionResponse(BaseModel):
    id: str
    quiz_id: str
    topic_id: Optional[str] = None
    topic_name: Optional[str] = None
    question_type: str                     
    question_text: str
    options: Optional[List[str]] = None
    citation: Optional[Citation] = None
                                                               

class QuestionWithAnswerResponse(QuestionResponse):
    expected_answer: str
    explanation: str
    source_chunk_ids: Optional[List[str]] = None

class QuizGenerateRequest(BaseModel):
    topic_ids: Optional[List[str]] = None
    num_questions_per_topic: Optional[int] = 2

class QuizResponse(BaseModel):
    id: str
    user_id: str
    title: str
    created_at: datetime
    questions: List[QuestionResponse]

    class Config:
        from_attributes = True

class AnswerSubmitItem(BaseModel):
    question_id: str
    student_answer: str

class QuizSubmitRequest(BaseModel):
    answers: List[AnswerSubmitItem]

class AnswerEvaluationResponse(BaseModel):
    question_id: str
    question_text: str
    topic_name: Optional[str] = None
    student_answer: str
    expected_answer: str
    is_correct: bool
    score: float
    feedback: str
    misconception: Optional[str] = None
    citation: Optional[Citation] = None

class QuizResultResponse(BaseModel):
    attempt_id: str
    quiz_id: str
    total_questions: int
    correct_answers: int
    accuracy_pct: float
    results: List[AnswerEvaluationResponse]
    gap_report_id: Optional[str] = None
