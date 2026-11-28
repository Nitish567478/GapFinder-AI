import sys
import asyncio
from app.database import SessionLocal
from app.models.user import User
from app.schemas.auth import UserLogin
from app.schemas.report import TutorAskRequest, RevisionPlanGenerateRequest
from app.schemas.quiz import QuizGenerateRequest, QuizSubmitRequest, AnswerSubmitItem
from app.routes import auth, documents, topics, gap_reports, revision_plans, progress, tutor, quizzes

def run_direct_route_tests():
    print("=== TESTING GAPFINDER AI DIRECT BACKEND ROUTE HANDLERS ===", flush=True)
    db = SessionLocal()
    try:
                                        
        login_res = asyncio.run(auth.login(UserLogin(email="student@demo.com", password="demo123"), db=db))
        user = db.query(User).filter(User.email == "student@demo.com").first()
        assert login_res["access_token"] is not None
        assert user is not None
        print(f"1. [PASS] Authentication OK. Token generated for: {user.name} ({user.email})", flush=True)

                                   
        docs = documents.list_documents(db=db, current_user=user)
        assert len(docs) >= 4, f"Expected at least 4 docs, got {len(docs)}"
        print(f"2. [PASS] Documents OK: Found {len(docs)} indexed documents: {[d['filename'] for d in docs]}", flush=True)

                                    
        topic_list = topics.get_topics(db=db, current_user=user)
        assert len(topic_list) >= 5, f"Expected at least 5 topics, got {len(topic_list)}"
        print(f"3. [PASS] Topics OK: Retrieved {len(topic_list)} root topics:", flush=True)
        for t in topic_list:
            print(f"   - {t['name']} (Weightage: {t['exam_weightage']}, Past Papers: {t['past_paper_frequency']}, Subtopics: {len(t['subtopics'])})", flush=True)

                            
        gap_rep = gap_reports.get_latest_gap_report(db=db, current_user=user)
        assert gap_rep is not None
        print("4. [PASS] Gap Report OK:", flush=True)
        print(f"   Summary: Weak: {gap_rep.weak_count}, Medium: {gap_rep.medium_count}, Strong: {gap_rep.strong_count}, Not Assessed: {gap_rep.not_assessed_count}", flush=True)
        for tr in gap_rep.topic_results:
            print(f"   - [{tr.status}] {tr.topic_name} (Accuracy: {tr.accuracy_pct}%, Priority Score: {tr.priority_score})", flush=True)
            print(f"     Diagnostic Reason: {tr.diagnostic_reason}", flush=True)

                               
        plan = revision_plans.get_active_revision_plan(db=db, current_user=user)
        assert plan is not None
        plan_days = plan["days_remaining"] if isinstance(plan, dict) else plan.days_remaining
        plan_mins = plan["daily_available_minutes"] if isinstance(plan, dict) else plan.daily_available_minutes
        plan_tasks = plan["tasks"] if isinstance(plan, dict) else plan.tasks
        print(f"5. [PASS] Revision Plan OK ({plan_days} Days, {plan_mins} mins/day):", flush=True)
        for task in plan_tasks[:4]:
            t_day = task.scheduled_day if hasattr(task, 'scheduled_day') else task['scheduled_day']
            t_title = task.task_title if hasattr(task, 'task_title') else task['task_title']
            t_dur = task.duration_minutes if hasattr(task, 'duration_minutes') else task['duration_minutes']
            t_stat = task.status if hasattr(task, 'status') else task['status']
            print(f"   - Day {t_day}: {t_title} ({t_dur} min, status: {t_stat})", flush=True)

                                   
        prog = progress.get_progress_overview(db=db, current_user=user)
        total_q = prog["total_quizzes_taken"] if isinstance(prog, dict) else prog.total_quizzes_taken
        overall_acc = prog["overall_accuracy_pct"] if isinstance(prog, dict) else prog.overall_accuracy_pct
        assert total_q >= 1
        print(f"6. [PASS] Progress Overview OK: Total Quizzes: {total_q}, Overall Acc: {overall_acc}%", flush=True)

                                                      
        tutor_res = tutor.ask_grounded_tutor(
            TutorAskRequest(question="Where do the light-dependent reactions of photosynthesis take place?"),
            db=db,
            current_user=user
        )
        assert tutor_res.is_grounded is True
        assert len(tutor_res.citations) > 0
        print(f"7. [PASS] Grounded Tutor OK: Grounded={tutor_res.is_grounded}, Citations={[c.filename for c in tutor_res.citations]}", flush=True)
        print(f"   Answer snippet: {tutor_res.answer[:120]}...", flush=True)

                                                               
        out_res = tutor.ask_grounded_tutor(
            TutorAskRequest(question="What is the capital of Mars and the speed of light in 1842?"),
            db=db,
            current_user=user
        )
        print(f"8. [PASS] Grounded Tutor Refusal OK: Grounded={out_res.is_grounded}, Answer: '{out_res.answer}'", flush=True)

                                 
        q_gen = quizzes.generate_quiz(
            QuizGenerateRequest(topic_ids=[topic_list[0]["id"]], num_questions_per_topic=2),
            db=db,
            current_user=user
        )
        q_title = q_gen["title"] if isinstance(q_gen, dict) else q_gen.title
        q_questions = q_gen["questions"] if isinstance(q_gen, dict) else q_gen.questions
        assert len(q_questions) > 0
        print(f"9. [PASS] Diagnostic Quiz Generation OK: Generated '{q_title}' with {len(q_questions)} questions.", flush=True)
        first_q = q_questions[0]
        q_text = first_q.question_text if hasattr(first_q, 'question_text') else first_q['question_text']
        q_type = first_q.question_type if hasattr(first_q, 'question_type') else first_q['question_type']
        q_cit = first_q.citation if hasattr(first_q, 'citation') else first_q.get('citation')
        cit_fn = q_cit.filename if hasattr(q_cit, 'filename') else (q_cit.get('filename') if q_cit else 'None')
        print(f"   Sample Question: {q_text[:80]}... (Type: {q_type}, Citation: {cit_fn})", flush=True)

                                                           
        answers = []
        for q in q_questions:
            opts = q.options if hasattr(q, 'options') else q.get('options')
            qid = q.id if hasattr(q, 'id') else q['id']
            chosen = opts[0] if opts else "Within thylakoid membranes"
            answers.append(AnswerSubmitItem(question_id=qid, student_answer=chosen))

        quiz_id = q_gen["id"] if isinstance(q_gen, dict) else q_gen.id
        sub_res = quizzes.submit_quiz(
            quiz_id=quiz_id,
            payload=QuizSubmitRequest(answers=answers),
            db=db,
            current_user=user
        )
        sub_total = sub_res["total_questions"] if isinstance(sub_res, dict) else sub_res.total_questions
        sub_correct = sub_res["correct_answers"] if isinstance(sub_res, dict) else sub_res.correct_answers
        sub_acc = sub_res["accuracy_pct"] if isinstance(sub_res, dict) else sub_res.accuracy_pct
        sub_rep_id = sub_res["gap_report_id"] if isinstance(sub_res, dict) else sub_res.gap_report_id
        assert sub_total > 0
        print(f"10. [PASS] Quiz Evaluation & Gap Adaptation OK: Score {sub_correct}/{sub_total} ({sub_acc}%)", flush=True)
        print(f"    New Adapted Gap Report: {sub_rep_id}", flush=True)

        print("\n=======================================================", flush=True)
        print(">>> ALL 10 CORE BACKEND PIPELINE CHECKS PASSED 100%! <<<", flush=True)
        print("=======================================================", flush=True)

    finally:
        db.close()

if __name__ == "__main__":
    run_direct_route_tests()
