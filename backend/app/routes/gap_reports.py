import json
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models.user import User
from ..models.topic import Topic
from ..models.quiz import QuizQuestion
from ..models.revision_plan import GapReport, TopicGapResult
from ..schemas.report import GapReportResponse, TopicGapResultResponse
from ..schemas.quiz import Citation
from ..services.security import get_current_user

router = APIRouter(prefix="/gap-reports", tags=["Gap Reports"])

def format_gap_report(report: GapReport, db: Session, user_id: str) -> GapReportResponse:
    results = db.query(TopicGapResult).filter(TopicGapResult.gap_report_id == report.id).all()
    
                                                        
    status_order = {"Weak": 0, "Not Assessed": 1, "Medium": 2, "Strong": 3}
    results.sort(key=lambda r: (status_order.get(r.status, 4), -r.priority_score))

    formatted_results = []
    weak_count = 0
    medium_count = 0
    strong_count = 0
    not_assessed_count = 0

    for r in results:
        topic = db.query(Topic).filter(Topic.id == r.topic_id).first()
        topic_name = topic.name if topic else "Topic"
        exam_weightage = topic.exam_weightage if topic else 1.0
        past_paper_freq = topic.past_paper_frequency if topic else 0

                                                        
        topic_questions = db.query(QuizQuestion).filter(QuizQuestion.topic_id == r.topic_id).all()
        citations = []
        for tq in topic_questions:
            if tq.citation_json:
                try:
                    c_dict = json.loads(tq.citation_json)
                    citation_obj = Citation(**c_dict)
                    if citation_obj not in citations:
                        citations.append(citation_obj)
                except Exception:
                    pass

        if r.status == "Weak":
            weak_count += 1
        elif r.status == "Medium":
            medium_count += 1
        elif r.status == "Strong":
            strong_count += 1
        else:
            not_assessed_count += 1

        formatted_results.append(TopicGapResultResponse(
            id=r.id,
            topic_id=r.topic_id,
            topic_name=topic_name,
            attempted_count=r.attempted_count,
            correct_count=r.correct_count,
            accuracy_pct=r.accuracy_pct,
            status=r.status,
            diagnostic_reason=r.diagnostic_reason,
            priority_score=r.priority_score,
            exam_weightage=exam_weightage,
            past_paper_frequency=past_paper_freq,
            citations=citations
        ))

    summary = json.loads(report.summary_json) if report.summary_json else {
        "weak": weak_count, "medium": medium_count, "strong": strong_count, "not_assessed": not_assessed_count
    }

    return GapReportResponse(
        id=report.id,
        user_id=report.user_id,
        attempt_id=report.attempt_id,
        created_at=report.created_at,
        summary=summary,
        topic_results=formatted_results,
        weak_count=weak_count,
        medium_count=medium_count,
        strong_count=strong_count,
        not_assessed_count=not_assessed_count
    )

@router.get("/latest", response_model=GapReportResponse)
def get_latest_gap_report(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    report = db.query(GapReport).filter(
        GapReport.user_id == current_user.id
    ).order_by(GapReport.created_at.desc()).first()

    if not report:
        raise HTTPException(
            status_code=404,
            detail="No gap reports found. Take your first diagnostic quiz to generate your Gap Report!"
        )

    return format_gap_report(report, db, current_user.id)

@router.get("/{report_id}", response_model=GapReportResponse)
def get_gap_report_by_id(
    report_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    report = db.query(GapReport).filter(
        GapReport.id == report_id,
        GapReport.user_id == current_user.id
    ).first()

    if not report:
        raise HTTPException(status_code=404, detail="Gap report not found")

    return format_gap_report(report, db, current_user.id)
