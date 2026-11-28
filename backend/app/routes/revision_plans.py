from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models.user import User
from ..models.topic import Topic
from ..models.revision_plan import GapReport, RevisionPlan, RevisionTask
from ..schemas.report import RevisionPlanResponse, RevisionPlanGenerateRequest, RevisionTaskResponse, TaskStatusUpdate
from ..services.security import get_current_user
from ..services.plan_generator import generate_adaptive_plan

router = APIRouter(prefix="", tags=["Revision Plans"])

@router.post("/revision-plans/generate", response_model=RevisionPlanResponse)
def create_revision_plan(
    req: RevisionPlanGenerateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
                            
    latest_report = db.query(GapReport).filter(
        GapReport.user_id == current_user.id
    ).order_by(GapReport.created_at.desc()).first()

    plan = generate_adaptive_plan(
        user_id=current_user.id,
        gap_report_id=latest_report.id if latest_report else None,
        days_remaining=req.days_remaining,
        daily_available_hours=req.daily_available_hours,
        db=db
    )

    return get_active_revision_plan(db=db, current_user=current_user)

@router.get("/revision-plans/active", response_model=RevisionPlanResponse)
def get_active_revision_plan(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    plan = db.query(RevisionPlan).filter(
        RevisionPlan.user_id == current_user.id,
        RevisionPlan.is_active == True
    ).order_by(RevisionPlan.created_at.desc()).first()

    if not plan:
        raise HTTPException(
            status_code=404,
            detail="No active revision plan found. Generate a plan to get your personalized daily schedule!"
        )

    tasks = db.query(RevisionTask).filter(
        RevisionTask.revision_plan_id == plan.id
    ).order_by(RevisionTask.scheduled_day, RevisionTask.id).all()

    formatted_tasks = []
    for t in tasks:
        topic_name = None
        if t.topic_id:
            top = db.query(Topic).filter(Topic.id == t.topic_id).first()
            if top:
                topic_name = top.name

        formatted_tasks.append(RevisionTaskResponse(
            id=t.id,
            topic_id=t.topic_id,
            topic_name=topic_name,
            scheduled_day=t.scheduled_day,
            task_title=t.task_title,
            task_description=t.task_description,
            duration_minutes=t.duration_minutes,
            status=t.status
        ))

    return {
        "id": plan.id,
        "user_id": plan.user_id,
        "gap_report_id": plan.gap_report_id,
        "days_remaining": plan.days_remaining,
        "daily_available_minutes": plan.daily_available_minutes,
        "is_active": plan.is_active,
        "created_at": plan.created_at,
        "tasks": formatted_tasks
    }

@router.patch("/revision-tasks/{task_id}", response_model=RevisionTaskResponse)
def update_task_status(
    task_id: str,
    payload: TaskStatusUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    task = db.query(RevisionTask).join(
        RevisionPlan, RevisionTask.revision_plan_id == RevisionPlan.id
    ).filter(
        RevisionTask.id == task_id,
        RevisionPlan.user_id == current_user.id
    ).first()

    if not task:
        raise HTTPException(status_code=404, detail="Revision task not found")

    valid_statuses = ["pending", "in_progress", "completed"]
    if payload.status not in valid_statuses:
        raise HTTPException(status_code=400, detail=f"Invalid status. Must be one of: {valid_statuses}")

    task.status = payload.status
    db.commit()
    db.refresh(task)

    topic_name = None
    if task.topic_id:
        top = db.query(Topic).filter(Topic.id == task.topic_id).first()
        if top:
            topic_name = top.name

    return RevisionTaskResponse(
        id=task.id,
        topic_id=task.topic_id,
        topic_name=topic_name,
        scheduled_day=task.scheduled_day,
        task_title=task.task_title,
        task_description=task.task_description,
        duration_minutes=task.duration_minutes,
        status=task.status
    )
