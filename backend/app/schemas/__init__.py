from .auth import UserRegister, UserLogin, UserResponse, TokenResponse
from .document import DocumentResponse, DocumentChunkResponse
from .topic import TopicCreate, TopicUpdate, TopicResponse, PastPaperQuestionResponse, PastPaperMapRequest
from .quiz import (
    Citation, QuestionResponse, QuestionWithAnswerResponse,
    QuizGenerateRequest, QuizResponse, AnswerSubmitItem,
    QuizSubmitRequest, AnswerEvaluationResponse, QuizResultResponse
)
from .report import (
    TopicGapResultResponse, GapReportResponse, RevisionTaskResponse,
    RevisionPlanResponse, RevisionPlanGenerateRequest, TaskStatusUpdate,
    ProgressOverviewResponse, TutorAskRequest, TutorAskResponse
)

__all__ = [
    "UserRegister", "UserLogin", "UserResponse", "TokenResponse",
    "DocumentResponse", "DocumentChunkResponse",
    "TopicCreate", "TopicUpdate", "TopicResponse", "PastPaperQuestionResponse", "PastPaperMapRequest",
    "Citation", "QuestionResponse", "QuestionWithAnswerResponse",
    "QuizGenerateRequest", "QuizResponse", "AnswerSubmitItem",
    "QuizSubmitRequest", "AnswerEvaluationResponse", "QuizResultResponse",
    "TopicGapResultResponse", "GapReportResponse", "RevisionTaskResponse",
    "RevisionPlanResponse", "RevisionPlanGenerateRequest", "TaskStatusUpdate",
    "ProgressOverviewResponse", "TutorAskRequest", "TutorAskResponse"
]
