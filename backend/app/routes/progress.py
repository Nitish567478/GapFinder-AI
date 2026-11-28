from typing import List, Dict, Any
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..models.user import User
from ..models.topic import Topic
from ..models.quiz import QuizAttempt, AnswerResponse, QuizQuestion
from ..models.revision_plan import GapReport, TopicGapResult, RevisionPlan, RevisionTask
from ..schemas.report import ProgressOverviewResponse, RevisionTaskResponse
from ..services.security import get_current_user

router = APIRouter(prefix="/progress", tags=["Progress Analytics"])

@router.get("/overview", response_model=ProgressOverviewResponse)
def get_progress_overview(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    attempts = db.query(QuizAttempt).filter(
        QuizAttempt.user_id == current_user.id,
        QuizAttempt.submitted_at != None
    ).order_by(QuizAttempt.submitted_at.asc()).all()

    total_attempts = len(attempts)
    if total_attempts == 0:
        return {
            "total_quizzes_taken": 0,
            "overall_accuracy_pct": 0.0,
            "weak_topics_count": 0,
            "medium_topics_count": 0,
            "strong_topics_count": 0,
            "not_assessed_count": 0,
            "latest_attempt_date": None,
            "score_history": [],
            "topic_accuracies": [],
            "active_plan_tasks": []
        }

    total_correct = sum(a.correct_answers for a in attempts)
    total_q = sum(a.total_questions for a in attempts)
    overall_accuracy = round((total_correct / total_q) * 100.0, 1) if total_q > 0 else 0.0

    score_history = []
    for idx, a in enumerate(attempts):
        score_history.append({
            "attempt_number": idx + 1,
            "quiz_id": a.quiz_id,
            "date": a.submitted_at.strftime("%b %d, %H:%M") if a.submitted_at else "N/A",
            "accuracy_pct": a.accuracy_pct,
            "correct_answers": a.correct_answers,
            "total_questions": a.total_questions
        })

                              
    latest_report = db.query(GapReport).filter(
        GapReport.user_id == current_user.id
    ).order_by(GapReport.created_at.desc()).first()

    weak_count = 0
    medium_count = 0
    strong_count = 0
    not_assessed_count = 0
    topic_accuracies = []

    if latest_report:
        gap_results = db.query(TopicGapResult).filter(TopicGapResult.gap_report_id == latest_report.id).all()
        for gr in gap_results:
            topic = db.query(Topic).filter(Topic.id == gr.topic_id).first()
            name = topic.name if topic else "Topic"
            if gr.status == "Weak":
                weak_count += 1
            elif gr.status == "Medium":
                medium_count += 1
            elif gr.status == "Strong":
                strong_count += 1
            else:
                not_assessed_count += 1

            topic_accuracies.append({
                "topic_id": gr.topic_id,
                "topic_name": name,
                "accuracy_pct": gr.accuracy_pct,
                "status": gr.status,
                "attempted_count": gr.attempted_count,
                "correct_count": gr.correct_count,
                "priority_score": gr.priority_score
            })

                       
    active_plan = db.query(RevisionPlan).filter(
        RevisionPlan.user_id == current_user.id,
        RevisionPlan.is_active == True
    ).first()

    active_tasks = []
    if active_plan:
        tasks = db.query(RevisionTask).filter(RevisionTask.revision_plan_id == active_plan.id).all()
        for t in tasks:
            top = db.query(Topic).filter(Topic.id == t.topic_id).first() if t.topic_id else None
            active_tasks.append(RevisionTaskResponse(
                id=t.id,
                topic_id=t.topic_id,
                topic_name=top.name if top else None,
                scheduled_day=t.scheduled_day,
                task_title=t.task_title,
                task_description=t.task_description,
                duration_minutes=t.duration_minutes,
                status=t.status
            ))

    return {
        "total_quizzes_taken": total_attempts,
        "overall_accuracy_pct": overall_accuracy,
        "weak_topics_count": weak_count,
        "medium_topics_count": medium_count,
        "strong_topics_count": strong_count,
        "not_assessed_count": not_assessed_count,
        "latest_attempt_date": attempts[-1].submitted_at if attempts else None,
        "score_history": score_history,
        "topic_accuracies": topic_accuracies,
        "active_plan_tasks": active_tasks
    }

@router.get("/topics")
def get_topic_progress_trends(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    topics = db.query(Topic).filter(Topic.user_id == current_user.id).all()
    attempts = db.query(QuizAttempt).filter(
        QuizAttempt.user_id == current_user.id,
        QuizAttempt.submitted_at != None
    ).order_by(QuizAttempt.submitted_at.asc()).all()

    trends = []
    for t in topics:
        history = []
        for idx, att in enumerate(attempts):
            responses = db.query(AnswerResponse).join(
                QuizQuestion, AnswerResponse.question_id == QuizQuestion.id
            ).filter(
                AnswerResponse.attempt_id == att.id,
                QuizQuestion.topic_id == t.id
            ).all()

            if responses:
                corr = sum(1 for r in responses if r.is_correct)
                acc = round((corr / len(responses)) * 100.0, 1)
                history.append({
                    "attempt": idx + 1,
                    "accuracy_pct": acc,
                    "attempted": len(responses)
                })

        trends.append({
            "topic_id": t.id,
            "topic_name": t.name,
            "exam_weightage": t.exam_weightage,
            "history": history
        })

    return trends
