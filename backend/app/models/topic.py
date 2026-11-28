from datetime import datetime, timezone
import uuid
from sqlalchemy import Column, String, Integer, Float, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from ..database import Base

def generate_uuid():
    return str(uuid.uuid4())

class Topic(Base):
    __tablename__ = "topics"

    id = Column(String, primary_key=True, default=generate_uuid)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    name = Column(String, nullable=False)
    parent_topic_id = Column(String, ForeignKey("topics.id", ondelete="SET NULL"), nullable=True)
    description = Column(Text, nullable=True)
    past_paper_frequency = Column(Integer, default=0)
    exam_weightage = Column(Float, default=1.0)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

                   
    user = relationship("User", back_populates="topics")
    parent_topic = relationship("Topic", remote_side=[id], backref="subtopics")
    past_paper_questions = relationship("PastPaperQuestion", back_populates="topic")
    quiz_questions = relationship("QuizQuestion", back_populates="topic")
    gap_results = relationship("TopicGapResult", back_populates="topic")
    revision_tasks = relationship("RevisionTask", back_populates="topic")

class PastPaperQuestion(Base):
    __tablename__ = "past_paper_questions"

    id = Column(String, primary_key=True, default=generate_uuid)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    document_id = Column(String, ForeignKey("documents.id", ondelete="CASCADE"), nullable=False)
    topic_id = Column(String, ForeignKey("topics.id", ondelete="SET NULL"), nullable=True, index=True)
    question_text = Column(Text, nullable=False)
    page_number = Column(Integer, nullable=True)
    mapping_confidence = Column(Float, default=0.0)

                   
    document = relationship("Document", back_populates="past_paper_questions")
    topic = relationship("Topic", back_populates="past_paper_questions")
