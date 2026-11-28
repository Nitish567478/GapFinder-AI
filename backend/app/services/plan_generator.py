import math
from typing import List, Dict, Any, Optional
from sqlalchemy.orm import Session
from ..models.topic import Topic
from ..models.revision_plan import GapReport, TopicGapResult, RevisionPlan, RevisionTask

def generate_adaptive_plan(
    user_id: str,
    gap_report_id: Optional[str],
    days_remaining: int,
    daily_available_hours: float,
    db: Session
) -> RevisionPlan:
    """
    Generates a personalized daily revision schedule strictly respecting time budget.
    Prioritizes high Priority Score = (1 - Accuracy) * Exam Weightage.
    Allocates practice re-test sessions after intensive study.
    """
                                                           
    existing_plans = db.query(RevisionPlan).filter(
        RevisionPlan.user_id == user_id,
        RevisionPlan.is_active == True
    ).all()
    for p in existing_plans:
        p.is_active = False

    daily_minutes = int(daily_available_hours * 60)
    total_budget_minutes = days_remaining * daily_minutes

    plan = RevisionPlan(
        user_id=user_id,
        gap_report_id=gap_report_id,
        days_remaining=days_remaining,
        daily_available_minutes=daily_minutes,
        is_active=True
    )
    db.add(plan)
    db.commit()
    db.refresh(plan)

                                     
    ranked_topics = []
    if gap_report_id:
        gap_results = db.query(TopicGapResult).filter(
            TopicGapResult.gap_report_id == gap_report_id
        ).all()
                                           
        gap_results.sort(key=lambda x: x.priority_score, reverse=True)
        for gr in gap_results:
            topic = db.query(Topic).filter(Topic.id == gr.topic_id).first()
            if topic:
                ranked_topics.append({
                    "topic": topic,
                    "status": gr.status,
                    "priority_score": gr.priority_score,
                    "reason": gr.diagnostic_reason
                })
    else:
                                         
        topics = db.query(Topic).filter(Topic.user_id == user_id).order_by(Topic.exam_weightage.desc()).all()
        for t in topics:
            ranked_topics.append({
                "topic": t,
                "status": "Not Assessed",
                "priority_score": round(1.0 * (t.exam_weightage or 1.0), 2),
                "reason": "Unassessed syllabus topic"
            })

    if not ranked_topics:
                                   
        return plan

                                 
                                      
    day_allocations = {day: [] for day in range(1, days_remaining + 1)}
    day_remaining_minutes = {day: daily_minutes for day in range(1, days_remaining + 1)}

    current_day = 1

                                                        
    for item in ranked_topics:
        topic = item["topic"]
        status = item["status"]
        priority = item["priority_score"]
        
                                                       
        if status == "Weak":
            study_duration = min(60, daily_minutes)
            retest_duration = 20
        elif status == "Not Assessed":
            study_duration = min(45, daily_minutes)
            retest_duration = 15
        elif status == "Medium":
            study_duration = min(35, daily_minutes)
            retest_duration = 15
        else:         
            study_duration = min(20, daily_minutes)
            retest_duration = 10

                                        
        scheduled = False
        for day in range(current_day, days_remaining + 1):
            if day_remaining_minutes[day] >= study_duration:
                                
                task1 = RevisionTask(
                    revision_plan_id=plan.id,
                    topic_id=topic.id,
                    scheduled_day=day,
                    task_title=f"Review & Target Gaps: {topic.name}",
                    task_description=f"Focus on verified gaps ({status}). Notes: {item.get('reason') or 'Review core concepts and formulas.'}",
                    duration_minutes=study_duration,
                    status="pending"
                )
                db.add(task1)
                day_remaining_minutes[day] -= study_duration

                                                      
                if day_remaining_minutes[day] >= retest_duration:
                    task2 = RevisionTask(
                        revision_plan_id=plan.id,
                        topic_id=topic.id,
                        scheduled_day=day,
                        task_title=f"Diagnostic Re-test: {topic.name}",
                        task_description=f"Take a 5-question re-test to verify gap closure on {topic.name}.",
                        duration_minutes=retest_duration,
                        status="pending"
                    )
                    db.add(task2)
                    day_remaining_minutes[day] -= retest_duration

                scheduled = True
                break

        if not scheduled:
                                                                           
            for day in range(1, days_remaining + 1):
                if day_remaining_minutes[day] >= 20:
                    task = RevisionTask(
                        revision_plan_id=plan.id,
                        topic_id=topic.id,
                        scheduled_day=day,
                        task_title=f"Speed Review: {topic.name}",
                        task_description=f"Summary review of key terms and past paper questions for {topic.name}.",
                        duration_minutes=day_remaining_minutes[day],
                        status="pending"
                    )
                    db.add(task)
                    day_remaining_minutes[day] = 0
                    break

                                                                     
    last_day = days_remaining
    if day_remaining_minutes[last_day] >= 30:
        db.add(RevisionTask(
            revision_plan_id=plan.id,
            topic_id=None,
            scheduled_day=last_day,
            task_title="Comprehensive Diagnostic Mock Test",
            task_description="Full syllabus review across all priority topics to measure overall exam readiness.",
            duration_minutes=min(60, day_remaining_minutes[last_day]),
            status="pending"
        ))

    db.commit()
    db.refresh(plan)
    return plan
