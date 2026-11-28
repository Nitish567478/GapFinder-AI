from datetime import datetime, timezone
import uuid
from sqlalchemy import Column, String, Integer, Float, Text, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from ..database import Base

def generate_uuid():
    return str(uuid.uuid4())

class GapReport(Base):
    __tablename__ = "gap_reports"

    id = Column(String, primary_key=True, default=generate_uuid)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    attempt_id = Column(String, ForeignKey("quiz_attempts.id", ondelete="SET NULL"), nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    summary_json = Column(Text, nullable=True)

                   
    user = relationship("User", back_populates="gap_reports")
    attempt = relationship("QuizAttempt", back_populates="gap_reports")
    topic_results = relationship("TopicGapResult", back_populates="gap_report", cascade="all, delete-orphan")
    revision_plans = relationship("RevisionPlan", back_populates="gap_report")

class TopicGapResult(Base):
    __tablename__ = "topic_gap_results"

    id = Column(String, primary_key=True, default=generate_uuid)
    gap_report_id = Column(String, ForeignKey("gap_reports.id", ondelete="CASCADE"), nullable=False, index=True)
    topic_id = Column(String, ForeignKey("topics.id", ondelete="CASCADE"), nullable=False)
    attempted_count = Column(Integer, default=0)
    correct_count = Column(Integer, default=0)
    accuracy_pct = Column(Float, default=0.0)
    status = Column(String, default="Not Assessed")                                      
    diagnostic_reason = Column(Text, nullable=True)
    priority_score = Column(Float, default=0.0)

                   
    gap_report = relationship("GapReport", back_populates="topic_results")
    topic = relationship("Topic", back_populates="gap_results")

class RevisionPlan(Base):
    __tablename__ = "revision_plans"

    id = Column(String, primary_key=True, default=generate_uuid)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    gap_report_id = Column(String, ForeignKey("gap_reports.id", ondelete="SET NULL"), nullable=True)
    days_remaining = Column(Integer, default=7)
    daily_available_minutes = Column(Integer, default=120)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    is_active = Column(Boolean, default=True)

                   
    user = relationship("User", back_populates="revision_plans")
    gap_report = relationship("GapReport", back_populates="revision_plans")
    tasks = relationship("RevisionTask", back_populates="revision_plan", cascade="all, delete-orphan")

class RevisionTask(Base):
    __tablename__ = "revision_tasks"

    id = Column(String, primary_key=True, default=generate_uuid)
    revision_plan_id = Column(String, ForeignKey("revision_plans.id", ondelete="CASCADE"), nullable=False, index=True)
    topic_id = Column(String, ForeignKey("topics.id", ondelete="SET NULL"), nullable=True)
    scheduled_day = Column(Integer, nullable=False)              
    task_title = Column(String, nullable=False)
    task_description = Column(Text, nullable=True)
    duration_minutes = Column(Integer, nullable=False)
    status = Column(String, default="pending")                                   

                   
    revision_plan = relationship("RevisionPlan", back_populates="tasks")
    topic = relationship("Topic", back_populates="revision_tasks")
