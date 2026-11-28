import json
from typing import Dict, Any, List
from sqlalchemy.orm import Session
from ..models.user import User
from ..models.topic import Topic
from ..models.quiz import QuizAttempt, AnswerResponse, QuizQuestion
from ..models.revision_plan import GapReport, TopicGapResult

def calculate_gap_report(user_id: str, attempt_id: str, db: Session) -> GapReport:
    """
    Computes deterministic topic-level accuracy, Weak/Medium/Strong/Not Assessed classifications,
    priority scores: (1 - Accuracy) * Exam Weightage, and evidence-based diagnostic reasons.
    """
                                 
    report = GapReport(
        user_id=user_id,
        attempt_id=attempt_id
    )
    db.add(report)
    db.commit()
    db.refresh(report)

                                      
    topics = db.query(Topic).filter(Topic.user_id == user_id).all()

                                                                                          
    user_attempts = db.query(QuizAttempt).filter(
        QuizAttempt.user_id == user_id,
        QuizAttempt.submitted_at != None
    ).all()
    attempt_ids = [a.id for a in user_attempts]

    topic_results_list = []
    summary_counts = {"weak": 0, "medium": 0, "strong": 0, "not_assessed": 0}

    for topic in topics:
                                                           
        responses = db.query(AnswerResponse).join(
            QuizQuestion, AnswerResponse.question_id == QuizQuestion.id
        ).filter(
            AnswerResponse.attempt_id.in_(attempt_ids),
            QuizQuestion.topic_id == topic.id
        ).all()

        attempted_count = len(responses)
        correct_count = sum(1 for r in responses if r.is_correct)

        if attempted_count == 0:
            status = "Not Assessed"
            accuracy_pct = 0.0
            diagnostic_reason = "No diagnostic questions attempted yet for this topic."
                                                                               
            priority_score = round(1.0 * (topic.exam_weightage or 1.0), 2)
            summary_counts["not_assessed"] += 1
        else:
            accuracy_pct = round((correct_count / attempted_count) * 100.0, 1)
            accuracy_decimal = correct_count / attempted_count
            priority_score = round((1.0 - accuracy_decimal) * (topic.exam_weightage or 1.0), 2)

                                             
            misconceptions = [r.misconception for r in responses if not r.is_correct and r.misconception]

            if accuracy_pct < 50.0:
                status = "Weak"
                summary_counts["weak"] += 1
                if misconceptions:
                    diagnostic_reason = f"Missed questions: {'; '.join(set(misconceptions[:2]))}"
                else:
                    diagnostic_reason = f"Demonstrated significant difficulty ({correct_count}/{attempted_count} correct answers)."
            elif accuracy_pct < 80.0:
                status = "Medium"
                summary_counts["medium"] += 1
                if misconceptions:
                    diagnostic_reason = f"Partially understood: {'; '.join(set(misconceptions[:2]))}"
                else:
                    diagnostic_reason = f"Moderate grasp of core concepts ({correct_count}/{attempted_count} correct answers)."
            else:
                status = "Strong"
                summary_counts["strong"] += 1
                diagnostic_reason = f"Consistently answered questions correctly ({correct_count}/{attempted_count} correct answers)."

        t_result = TopicGapResult(
            gap_report_id=report.id,
            topic_id=topic.id,
            attempted_count=attempted_count,
            correct_count=correct_count,
            accuracy_pct=accuracy_pct,
            status=status,
            diagnostic_reason=diagnostic_reason,
            priority_score=priority_score
        )
        db.add(t_result)
        topic_results_list.append(t_result)

    report.summary_json = json.dumps(summary_counts)
    db.commit()
    db.refresh(report)

    return report
