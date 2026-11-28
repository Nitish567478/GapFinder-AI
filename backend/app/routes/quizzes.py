import json
from datetime import datetime, timezone
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..models.user import User
from ..models.topic import Topic
from ..models.quiz import Quiz, QuizQuestion, QuizAttempt, AnswerResponse
from ..models.revision_plan import RevisionPlan
from ..schemas.quiz import (
    QuizGenerateRequest, QuizResponse, QuestionResponse,
    QuizSubmitRequest, QuizResultResponse, AnswerEvaluationResponse, Citation
)
from ..services.security import get_current_user
from ..services.quiz_generator import generate_questions_for_topic
from ..services.answer_evaluator import evaluate_student_answer
from ..services.gap_analyzer import calculate_gap_report
from ..services.plan_generator import generate_adaptive_plan

router = APIRouter(prefix="", tags=["Quizzes & Assessment"])

@router.post("/quizzes/generate", response_model=QuizResponse)
def generate_quiz(
    req: QuizGenerateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
                                             
    if req.topic_ids and len(req.topic_ids) > 0:
        topics = db.query(Topic).filter(
            Topic.id.in_(req.topic_ids),
            Topic.user_id == current_user.id
        ).all()
    else:
                                             
        topics = db.query(Topic).filter(Topic.user_id == current_user.id).all()

    if not topics:
        raise HTTPException(
            status_code=400,
            detail="No topics found. Please upload a syllabus and generate your topic map first."
        )

                            
    quiz = Quiz(
        user_id=current_user.id,
        title=f"Diagnostic Quiz - {datetime.now().strftime('%b %d, %Y %H:%M')}"
    )
    db.add(quiz)
    db.commit()
    db.refresh(quiz)

    total_created_questions = []

    for topic in topics:
        q_list = generate_questions_for_topic(
            topic_id=topic.id,
            topic_name=topic.name,
            user_id=current_user.id,
            num_questions=req.num_questions_per_topic or 2
        )

        for q in q_list:
            db_question = QuizQuestion(
                quiz_id=quiz.id,
                topic_id=topic.id,
                question_type=q["question_type"],
                question_text=q["question_text"],
                options_json=json.dumps(q["options"]) if q.get("options") else None,
                expected_answer=q["expected_answer"],
                explanation=q["explanation"],
                citation_json=json.dumps(q["citation"]) if q.get("citation") else None,
                source_chunk_ids_json=json.dumps(q["source_chunk_ids"]) if q.get("source_chunk_ids") else None
            )
            db.add(db_question)
            total_created_questions.append((db_question, topic.name, q.get("citation")))

    if not total_created_questions:
        db.delete(quiz)
        db.commit()
        raise HTTPException(
            status_code=400,
            detail="Could not generate questions: The uploaded study material does not contain enough information for the selected topics."
        )

    db.commit()
    db.refresh(quiz)

                                              
    formatted_questions = []
    for db_q, t_name, cit in total_created_questions:
        db.refresh(db_q)
        formatted_questions.append(QuestionResponse(
            id=db_q.id,
            quiz_id=quiz.id,
            topic_id=db_q.topic_id,
            topic_name=t_name,
            question_type=db_q.question_type,
            question_text=db_q.question_text,
            options=json.loads(db_q.options_json) if db_q.options_json else None,
            citation=Citation(**json.loads(db_q.citation_json)) if db_q.citation_json else None
        ))

    return {
        "id": quiz.id,
        "user_id": quiz.user_id,
        "title": quiz.title,
        "created_at": quiz.created_at,
        "questions": formatted_questions
    }

@router.get("/quizzes/{quiz_id}", response_model=QuizResponse)
def get_quiz(
    quiz_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    quiz = db.query(Quiz).filter(Quiz.id == quiz_id, Quiz.user_id == current_user.id).first()
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found")

    questions = db.query(QuizQuestion).filter(QuizQuestion.quiz_id == quiz.id).all()
    formatted = []
    for q in questions:
        topic = db.query(Topic).filter(Topic.id == q.topic_id).first()
        formatted.append(QuestionResponse(
            id=q.id,
            quiz_id=q.quiz_id,
            topic_id=q.topic_id,
            topic_name=topic.name if topic else "General",
            question_type=q.question_type,
            question_text=q.question_text,
            options=json.loads(q.options_json) if q.options_json else None,
            citation=Citation(**json.loads(q.citation_json)) if q.citation_json else None
        ))

    return {
        "id": quiz.id,
        "user_id": quiz.user_id,
        "title": quiz.title,
        "created_at": quiz.created_at,
        "questions": formatted
    }

@router.post("/quizzes/{quiz_id}/submit", response_model=QuizResultResponse)
def submit_quiz(
    quiz_id: str,
    payload: QuizSubmitRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    quiz = db.query(Quiz).filter(Quiz.id == quiz_id, Quiz.user_id == current_user.id).first()
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found")

                    
    attempt = QuizAttempt(
        user_id=current_user.id,
        quiz_id=quiz.id,
        total_questions=len(payload.answers),
        started_at=quiz.created_at,
        submitted_at=datetime.now(timezone.utc)
    )
    db.add(attempt)
    db.commit()
    db.refresh(attempt)

    evaluated_results = []
    correct_count = 0

    for item in payload.answers:
        q = db.query(QuizQuestion).filter(
            QuizQuestion.id == item.question_id,
            QuizQuestion.quiz_id == quiz.id
        ).first()

        if not q:
            continue

        topic = db.query(Topic).filter(Topic.id == q.topic_id).first()
        citation = json.loads(q.citation_json) if q.citation_json else {"filename": "Notes.pdf", "page_number": 1}

        eval_result = evaluate_student_answer(
            question_text=q.question_text,
            question_type=q.question_type,
            expected_answer=q.expected_answer,
            student_answer=item.student_answer,
            source_explanation=q.explanation,
            citation=citation,
            topic_name=topic.name if topic else ""
        )

        if eval_result["is_correct"]:
            correct_count += 1

                               
        resp = AnswerResponse(
            attempt_id=attempt.id,
            question_id=q.id,
            student_answer=item.student_answer,
            is_correct=eval_result["is_correct"],
            score=eval_result["score"],
            feedback=eval_result["feedback"],
            misconception=eval_result.get("misconception")
        )
        db.add(resp)

        evaluated_results.append(AnswerEvaluationResponse(
            question_id=q.id,
            question_text=q.question_text,
            topic_name=topic.name if topic else "General",
            student_answer=item.student_answer,
            expected_answer=q.expected_answer,
            is_correct=eval_result["is_correct"],
            score=eval_result["score"],
            feedback=eval_result["feedback"],
            misconception=eval_result.get("misconception"),
            citation=Citation(**citation) if citation else None
        ))

                               
    total_q = len(payload.answers) if len(payload.answers) > 0 else 1
    accuracy_pct = round((correct_count / total_q) * 100.0, 1)
    attempt.correct_answers = correct_count
    attempt.accuracy_pct = accuracy_pct
    db.commit()

                                        
    gap_report = calculate_gap_report(user_id=current_user.id, attempt_id=attempt.id, db=db)

                                                                  
    active_plan = db.query(RevisionPlan).filter(
        RevisionPlan.user_id == current_user.id,
        RevisionPlan.is_active == True
    ).first()

    if active_plan:
        generate_adaptive_plan(
            user_id=current_user.id,
            gap_report_id=gap_report.id,
            days_remaining=active_plan.days_remaining,
            daily_available_hours=active_plan.daily_available_minutes / 60.0,
            db=db
        )

    return {
        "attempt_id": attempt.id,
        "quiz_id": quiz.id,
        "total_questions": len(payload.answers),
        "correct_answers": correct_count,
        "accuracy_pct": accuracy_pct,
        "results": evaluated_results,
        "gap_report_id": gap_report.id
    }

@router.get("/attempts")
def list_attempts(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    attempts = db.query(QuizAttempt).filter(
        QuizAttempt.user_id == current_user.id,
        QuizAttempt.submitted_at != None
    ).order_by(QuizAttempt.submitted_at.desc()).all()

    results = []
    for a in attempts:
        quiz = db.query(Quiz).filter(Quiz.id == a.quiz_id).first()
        results.append({
            "id": a.id,
            "quiz_id": a.quiz_id,
            "quiz_title": quiz.title if quiz else "Diagnostic Quiz",
            "started_at": a.started_at,
            "submitted_at": a.submitted_at,
            "total_questions": a.total_questions,
            "correct_answers": a.correct_answers,
            "accuracy_pct": a.accuracy_pct
        })
    return results
