import os
import json
from datetime import datetime, timezone, timedelta
from app.database import SessionLocal, engine, Base
from app.config import settings
from app.models.user import User
from app.models.document import Document, DocumentChunk
from app.models.topic import Topic, PastPaperQuestion
from app.models.quiz import Quiz, QuizQuestion, QuizAttempt, AnswerResponse
from app.models.revision_plan import GapReport, TopicGapResult, RevisionPlan, RevisionTask
from app.services.security import get_password_hash
from app.services.chunking import chunk_pages_data
from app.services.embeddings import vector_store

def seed_database():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        print("[Seeding] Checking demo student...")
        demo_user = db.query(User).filter(User.email == "student@demo.com").first()
        if not demo_user:
            demo_user = User(
                name="Alex Vance (Demo Student)",
                email="student@demo.com",
                password_hash=get_password_hash("demo123")
            )
            db.add(demo_user)
            db.commit()
            db.refresh(demo_user)
            print(f"[Seeding] Created demo student: {demo_user.email}")
        else:
            print(f"[Seeding] Demo student already exists: {demo_user.id}")

                                                       
        has_learning_data = any(
            (
                db.query(Document.id).filter(Document.user_id == demo_user.id).first(),
                db.query(Topic.id).filter(Topic.user_id == demo_user.id).first(),
                db.query(Quiz.id).filter(Quiz.user_id == demo_user.id).first(),
                db.query(QuizAttempt.id).filter(QuizAttempt.user_id == demo_user.id).first(),
                db.query(GapReport.id).filter(GapReport.user_id == demo_user.id).first(),
                db.query(RevisionPlan.id).filter(RevisionPlan.user_id == demo_user.id).first(),
            )
        )
        if has_learning_data:
            print("[Seeding] Demo learning data already exists. Skipping duplication.")
            return

                                           
        user_storage = os.path.join(settings.UPLOAD_DIR, demo_user.id)
        os.makedirs(user_storage, exist_ok=True)

                         
        syllabus_content = """Advanced Biology - High School & College Preparatory Examination Syllabus
Year: 2026

Unit 1: Photosynthesis and Cellular Respiration
- Light-dependent reactions and photophosphorylation in the thylakoid membrane.
- The Calvin cycle (light-independent reactions), carbon fixation by RuBisCO, and G3P synthesis.
- Cellular respiration: Glycolysis, the Krebs citric acid cycle, and oxidative phosphorylation.

Unit 2: Cell Structure and Organelle Function
- Eukaryotic and prokaryotic cell morphology and structural differences.
- Organelle specialization: Mitochondria, rough and smooth endoplasmic reticulum, Golgi apparatus, and lysosomes.
- Membrane transport: Osmosis, active transport pump mechanisms, and receptor-mediated endocytosis.

Unit 3: Genetics Basics and Heredity
- Mendelian inheritance patterns: Monohybrid and dihybrid crosses, law of segregation, and independent assortment.
- Non-Mendelian genetics: Incomplete dominance, codominance, and sex-linked genetic traits.
- Pedigree analysis and probability calculation in genetic inheritance.

Unit 4: DNA Replication and Protein Synthesis
- Semi-conservative replication mechanism: DNA helicase, primase, DNA polymerase III, and ligase.
- Transcription: RNA polymerase promoter binding, mRNA elongation, and post-transcriptional splicing.
- Translation: Ribosomal tRNA codon recognition, peptide bond formation, and termination.

Unit 5: Enzyme Kinetics and Regulation
- Enzyme-substrate binding: Lock-and-key model vs induced fit model.
- Factors affecting rate: Temperature, pH optimum, and substrate saturation.
- Inhibition: Competitive inhibitors (increasing Km) vs non-competitive allosteric inhibitors (decreasing Vmax).
"""
        syllabus_path = os.path.join(user_storage, "Biology_Syllabus_2026.txt")
        with open(syllabus_path, "w", encoding="utf-8") as f:
            f.write(syllabus_content)

                                         
        notes1_content = """CHAPTER 1: PHOTOSYNTHESIS AND CELLULAR BIOENERGETICS
Source: Advanced Cell Biology Notes (Dr. E. Ward, 2026)

Section 1.1: The Light Reactions
The light-dependent reactions of photosynthesis take place exclusively within the thylakoid membranes of chloroplasts. Chlorophyll a and carotenoid pigments embedded in Photosystem II (P680) absorb solar photon energy, exciting electrons to a higher energy state. Photolysis of water occurs at the oxygen-evolving complex, splitting H2O into 2H+, 2e-, and releasing molecular oxygen (O2) as an essential byproduct.

Excited electrons travel down an electron transport chain consisting of plastoquinone, the cytochrome b6f complex, and plastocyanin. This transport pumps protons from the chloroplast stroma into the thylakoid lumen, establishing a steep electrochemical proton gradient (delta pH). As protons diffuse back into the stroma through ATP synthase complexes, ATP is generated via photophosphorylation. Simultaneously, Photosystem I (P700) re-energizes electrons to reduce NADP+ into NADPH via ferredoxin-NADP+ reductase.

Section 1.2: The Calvin Cycle (Light-Independent Reactions)
The Calvin cycle operates in the chloroplast stroma and requires the ATP and NADPH produced during the light reactions. In stage 1 (Carbon Fixation), the enzyme Ribulose-1,5-bisphosphate carboxylase/oxygenase (RuBisCO) catalyzes the carboxylation of 5-carbon Ribulose 1,5-bisphosphate (RuBP) with atmospheric CO2, forming an unstable 6-carbon intermediate that immediately cleaves into two molecules of 3-phosphoglycerate (3-PGA).

In stage 2 (Reduction), ATP and NADPH are consumed to reduce 3-PGA into glyceraldehyde-3-phosphate (G3P). For every three turns of the cycle, one net G3P molecule exits to synthesize glucose and other carbohydrates. In stage 3 (Regeneration), ATP is expended to regenerate RuBP from the remaining G3P molecules, ensuring continuous operational turnover.
"""
        notes1_path = os.path.join(user_storage, "Cell_Bioenergetics_Notes.txt")
        with open(notes1_path, "w", encoding="utf-8") as f:
            f.write(notes1_content)

                                         
        notes2_content = """CHAPTER 2: CELL STRUCTURE, ORGANELLES AND MEMBRANE DYNAMICS
Source: Comprehensive Biology Review (Pearson Academic, 2026)

Section 2.1: Organelle Specialization
Eukaryotic cells are defined by extensive internal compartmentalization. The nucleus houses chromatin and the nucleolus, the site of ribosomal RNA (rRNA) transcription and preliminary ribosome assembly.

The Endoplasmic Reticulum (ER) consists of rough and smooth domains. The rough ER is studded with membrane-bound 80S ribosomes that synthesize secretory, lysosomal, and integral membrane proteins. Inside the rough ER lumen, nascent polypeptides undergo chaperone-assisted folding and initial N-linked glycosylation. The smooth ER lacks ribosomes and synthesizes lipids, phospholipids, and steroid hormones, while also sequestering calcium ions (Ca2+) and detoxifying lipid-soluble drugs via cytochrome P450 enzymes.

The Golgi apparatus features distinct cis, medial, and trans cisternae. Vesicles budding from the ER fuse at the cis-Golgi face. Proteins undergo sequential carbohydrate modification, phosphorylation, and sorting before budding from the trans-Golgi network for targeted trafficking to lysosomes, secretory granules, or the plasma membrane.

Mitochondria possess a double membrane; the inner membrane is folded into extensive cristae to maximize surface area for ATP synthase and respiratory complexes. Lysosomes maintain an acidic interior (pH ~4.5 to 5.0) via vacuolar H+-ATPases, containing over 50 acid hydrolases responsible for autophagy and degrading phagocytosed debris.
"""
        notes2_path = os.path.join(user_storage, "Cell_Structure_Notes.txt")
        with open(notes2_path, "w", encoding="utf-8") as f:
            f.write(notes2_content)

                            
        past_paper_content = """BIOLOGY ADVANCED PLACEMENT EXAM - ARCHIVED PAST PAPERS (2023-2025)

Question 1: Explain how the photolysis of water in Photosystem II directly contributes to the proton gradient across the thylakoid membrane.
Question 2: Contrast the role of the thylakoid lumen with the chloroplast stroma during ATP and NADPH synthesis.
Question 3: Describe the catalytic mechanism of RuBisCO during carbon fixation in the Calvin cycle.
Question 4: What is the metabolic fate of glyceraldehyde-3-phosphate (G3P) generated in the reduction phase of the Calvin cycle?
Question 5: Why does uncoupling of the mitochondrial inner membrane cause a rapid drop in ATP synthesis without halting oxygen consumption?
Question 6: Compare the structural and biochemical functions of the rough endoplasmic reticulum versus the smooth endoplasmic reticulum.
Question 7: How do lysosomes maintain their internal acidic pH, and what prevents lysosomal enzymes from destroying the host cell if a lysosome ruptures in the neutral cytoplasm?
Question 8: In a monohybrid cross of heterozygous individuals (Aa x Aa), calculate the theoretical phenotypic ratio assuming complete dominance.
Question 9: Outline the essential enzymatic role of DNA helicase and DNA topoisomerase at the eukaryotic replication fork.
Question 10: How do competitive inhibitors alter the apparent Michaelis constant (Km) without changing maximum velocity (Vmax)?
"""
        past_paper_path = os.path.join(user_storage, "Biology_Past_Papers.txt")
        with open(past_paper_path, "w", encoding="utf-8") as f:
            f.write(past_paper_content)

                                       
        doc_files = [
            ("Biology_Syllabus_2026.txt", syllabus_path, "syllabus"),
            ("Cell_Bioenergetics_Notes.txt", notes1_path, "study_material"),
            ("Cell_Structure_Notes.txt", notes2_path, "study_material"),
            ("Biology_Past_Papers.txt", past_paper_path, "past_paper")
        ]

        doc_entities = {}
        for fname, fpath, dtype in doc_files:
            doc = Document(
                user_id=demo_user.id,
                filename=fname,
                stored_path=fpath,
                doc_type=dtype,
                status="Indexed"
            )
            db.add(doc)
            db.commit()
            db.refresh(doc)
            doc_entities[fname] = doc

            with open(fpath, "r", encoding="utf-8") as f:
                content = f.read()

            chunks = chunk_pages_data(
                pages_data=[{"page_number": 1, "content": content, "section_heading": fname.replace(".txt", "")}],
                user_id=demo_user.id,
                document_id=doc.id,
                filename=fname,
                doc_type=dtype
            )

            for c in chunks:
                db_c = DocumentChunk(
                    document_id=doc.id,
                    user_id=demo_user.id,
                    chunk_index=c["chunk_index"],
                    content=c["content"],
                    page_number=c["page_number"],
                    section_heading=c["section_heading"],
                    vector_id=f"{doc.id}_{c['chunk_index']}"
                )
                db.add(db_c)
            vector_store.add_chunks(chunks)

        db.commit()
        print("[Seeding] Ingested and indexed 4 sample documents.")

                                 
        t_photo = Topic(
            user_id=demo_user.id,
            name="Photosynthesis & Bioenergetics",
            description="Light reactions, photolysis of water, Calvin cycle, and carbon fixation",
            past_paper_frequency=4,
            exam_weightage=3.0
        )
        t_cell = Topic(
            user_id=demo_user.id,
            name="Cell Structure & Organelle Function",
            description="Rough/Smooth ER, Golgi sorting, mitochondria, and lysosomal mechanisms",
            past_paper_frequency=3,
            exam_weightage=2.5
        )
        t_genetics = Topic(
            user_id=demo_user.id,
            name="Genetics Basics & Heredity",
            description="Mendelian segregation, independent assortment, and pedigree patterns",
            past_paper_frequency=1,
            exam_weightage=1.5
        )
        t_dna = Topic(
            user_id=demo_user.id,
            name="DNA Replication & Protein Synthesis",
            description="Helicase, replication forks, transcription, splicing, and translation",
            past_paper_frequency=1,
            exam_weightage=1.5
        )
        t_enzymes = Topic(
            user_id=demo_user.id,
            name="Enzyme Kinetics & Regulation",
            description="Michaelis-Menten dynamics, competitive vs allosteric inhibition, and activation energy",
            past_paper_frequency=1,
            exam_weightage=1.5
        )

        db.add_all([t_photo, t_cell, t_genetics, t_dna, t_enzymes])
        db.commit()
        for t in [t_photo, t_cell, t_genetics, t_dna, t_enzymes]:
            db.refresh(t)

                          
        sub_calvin = Topic(
            user_id=demo_user.id,
            name="Calvin Cycle and Carbon Fixation",
            parent_topic_id=t_photo.id,
            description="RuBisCO carboxylation and G3P synthesis",
            past_paper_frequency=2,
            exam_weightage=2.0
        )
        sub_er = Topic(
            user_id=demo_user.id,
            name="Endoplasmic Reticulum & Golgi Trafficking",
            parent_topic_id=t_cell.id,
            description="Rough vs Smooth ER and cis/trans Golgi processing",
            past_paper_frequency=2,
            exam_weightage=2.0
        )
        db.add_all([sub_calvin, sub_er])
        db.commit()
        print("[Seeding] Created topics and subtopics.")

                                     
        pq1 = PastPaperQuestion(
            user_id=demo_user.id,
            document_id=doc_entities["Biology_Past_Papers.txt"].id,
            topic_id=t_photo.id,
            question_text="Explain how the photolysis of water in Photosystem II directly contributes to the proton gradient across the thylakoid membrane.",
            page_number=1,
            mapping_confidence=0.92
        )
        pq2 = PastPaperQuestion(
            user_id=demo_user.id,
            document_id=doc_entities["Biology_Past_Papers.txt"].id,
            topic_id=t_photo.id,
            question_text="Describe the catalytic mechanism of RuBisCO during carbon fixation in the Calvin cycle.",
            page_number=1,
            mapping_confidence=0.88
        )
        pq3 = PastPaperQuestion(
            user_id=demo_user.id,
            document_id=doc_entities["Biology_Past_Papers.txt"].id,
            topic_id=t_cell.id,
            question_text="Compare the structural and biochemical functions of the rough endoplasmic reticulum versus the smooth endoplasmic reticulum.",
            page_number=1,
            mapping_confidence=0.95
        )
        pq4 = PastPaperQuestion(
            user_id=demo_user.id,
            document_id=doc_entities["Biology_Past_Papers.txt"].id,
            topic_id=t_cell.id,
            question_text="How do lysosomes maintain their internal acidic pH, and what prevents lysosomal enzymes from destroying host cells?",
            page_number=1,
            mapping_confidence=0.91
        )
        db.add_all([pq1, pq2, pq3, pq4])
        db.commit()

                                                                                                       
        quiz = Quiz(
            user_id=demo_user.id,
            title="Initial Subject Diagnostic Baseline (Demo)"
        )
        db.add(quiz)
        db.commit()
        db.refresh(quiz)

                            
        q1 = QuizQuestion(
            quiz_id=quiz.id,
            topic_id=t_photo.id,
            question_type="mcq",
            question_text="Where do the light-dependent reactions of photosynthesis specifically take place in the chloroplast?",
            options_json=json.dumps([
                "Within the thylakoid membranes",
                "Inside the inner mitochondrial matrix",
                "Freely in the chloroplast stroma",
                "Attached to the outer chloroplast envelope"
            ]),
            expected_answer="Within the thylakoid membranes",
            explanation="As stated in Section 1.1: 'The light-dependent reactions of photosynthesis take place exclusively within the thylakoid membranes of chloroplasts.'",
            citation_json=json.dumps({"filename": "Cell_Bioenergetics_Notes.txt", "page_number": 1, "section_heading": "Section 1.1"}),
            source_chunk_ids_json=json.dumps([f"{doc_entities['Cell_Bioenergetics_Notes.txt'].id}_0"])
        )
        q2 = QuizQuestion(
            quiz_id=quiz.id,
            topic_id=t_photo.id,
            question_type="short_answer",
            question_text="Which specific enzyme catalyzes the carboxylation of RuBP in stage 1 of the Calvin cycle?",
            options_json=None,
            expected_answer="RuBisCO (Ribulose-1,5-bisphosphate carboxylase/oxygenase)",
            explanation="Section 1.2 explains that RuBisCO catalyzes the carboxylation of RuBP with atmospheric CO2.",
            citation_json=json.dumps({"filename": "Cell_Bioenergetics_Notes.txt", "page_number": 1, "section_heading": "Section 1.2"}),
            source_chunk_ids_json=json.dumps([f"{doc_entities['Cell_Bioenergetics_Notes.txt'].id}_1"])
        )
        q3 = QuizQuestion(
            quiz_id=quiz.id,
            topic_id=t_cell.id,
            question_type="mcq",
            question_text="What primary biochemical process distinguishes the smooth endoplasmic reticulum from the rough endoplasmic reticulum?",
            options_json=json.dumps([
                "Synthesis of lipids and steroid hormones, and detoxification",
                "Transcription of ribosomal RNA (rRNA)",
                "Synthesis of lysosomal and secreted proteins on 80S ribosomes",
                "ATP generation via oxidative phosphorylation"
            ]),
            expected_answer="Synthesis of lipids and steroid hormones, and detoxification",
            explanation="Section 2.1 notes that the smooth ER lacks ribosomes and synthesizes lipids, phospholipids, and steroid hormones, and detoxifies drugs.",
            citation_json=json.dumps({"filename": "Cell_Structure_Notes.txt", "page_number": 1, "section_heading": "Section 2.1"}),
            source_chunk_ids_json=json.dumps([f"{doc_entities['Cell_Structure_Notes.txt'].id}_0"])
        )
        q4 = QuizQuestion(
            quiz_id=quiz.id,
            topic_id=t_cell.id,
            question_type="short_answer",
            question_text="How do lysosomes maintain their acidic internal pH of 4.5 to 5.0?",
            options_json=None,
            expected_answer="Via vacuolar H+-ATPases (proton pumps) in the lysosomal membrane",
            explanation="Section 2.1 explicitly states that lysosomes maintain an acidic interior via vacuolar H+-ATPases pumping protons.",
            citation_json=json.dumps({"filename": "Cell_Structure_Notes.txt", "page_number": 1, "section_heading": "Section 2.1"}),
            source_chunk_ids_json=json.dumps([f"{doc_entities['Cell_Structure_Notes.txt'].id}_1"])
        )

        db.add_all([q1, q2, q3, q4])
        db.commit()
        for q in [q1, q2, q3, q4]:
            db.refresh(q)

                                                                                     
                                                                                                
                                                                                    
                                                                                     
                                                   
                                 
        attempt_time = datetime.now(timezone.utc) - timedelta(hours=2)
        attempt = QuizAttempt(
            user_id=demo_user.id,
            quiz_id=quiz.id,
            started_at=attempt_time - timedelta(minutes=15),
            submitted_at=attempt_time,
            total_questions=4,
            correct_answers=1,
            accuracy_pct=25.0
        )
        db.add(attempt)
        db.commit()
        db.refresh(attempt)

        r1 = AnswerResponse(
            attempt_id=attempt.id,
            question_id=q1.id,
            student_answer="Freely in the chloroplast stroma",
            is_correct=False,
            score=0.0,
            feedback="Incorrect. The correct answer is 'Within the thylakoid membranes'. Light reactions occur in the thylakoid membrane.",
            misconception="Confused location of light reactions (thylakoids) with dark reactions/Calvin cycle (stroma)"
        )
        r2 = AnswerResponse(
            attempt_id=attempt.id,
            question_id=q2.id,
            student_answer="ATP Synthase Complex",
            is_correct=False,
            score=0.0,
            feedback="Incorrect. The correct answer is 'RuBisCO'. ATP Synthase generates ATP during photophosphorylation, not carbon fixation.",
            misconception="Confused photophosphorylation enzyme with carbon fixation catalyst (RuBisCO)"
        )
        r3 = AnswerResponse(
            attempt_id=attempt.id,
            question_id=q3.id,
            student_answer="Synthesis of lipids and steroid hormones, and detoxification",
            is_correct=True,
            score=1.0,
            feedback="Correct! Smooth ER specializes in lipid synthesis, calcium storage, and chemical detoxification.",
            misconception=None
        )
        r4 = AnswerResponse(
            attempt_id=attempt.id,
            question_id=q4.id,
            student_answer="Passive diffusion of water",
            is_correct=False,
            score=0.0,
            feedback="Incorrect. Acidic pH is maintained through active proton pumping via vacuolar H+-ATPases.",
            misconception="Overlooked active proton pumping mechanism in lysosomal membrane"
        )
        db.add_all([r1, r2, r3, r4])
        db.commit()

                           
                                                                                   
                                                                                         
                                                                          
                                                                                 
                                                                         
        gap_rep = GapReport(
            user_id=demo_user.id,
            attempt_id=attempt.id,
            created_at=attempt_time,
            summary_json=json.dumps({"weak": 1, "medium": 1, "strong": 0, "not_assessed": 3})
        )
        db.add(gap_rep)
        db.commit()
        db.refresh(gap_rep)

        gr_photo = TopicGapResult(
            gap_report_id=gap_rep.id,
            topic_id=t_photo.id,
            attempted_count=2,
            correct_count=0,
            accuracy_pct=0.0,
            status="Weak",
            diagnostic_reason="Missed questions: Confused location of light reactions with stroma; confused photophosphorylation with RuBisCO carbon fixation.",
            priority_score=3.0
        )
        gr_cell = TopicGapResult(
            gap_report_id=gap_rep.id,
            topic_id=t_cell.id,
            attempted_count=2,
            correct_count=1,
            accuracy_pct=50.0,
            status="Medium",
            diagnostic_reason="Partially understood: Grasps smooth ER lipid synthesis but missed active proton transport in lysosomal acidification.",
            priority_score=1.25
        )
        gr_genetics = TopicGapResult(
            gap_report_id=gap_rep.id,
            topic_id=t_genetics.id,
            attempted_count=0,
            correct_count=0,
            accuracy_pct=0.0,
            status="Not Assessed",
            diagnostic_reason="No diagnostic questions attempted yet for this topic.",
            priority_score=1.5
        )
        gr_dna = TopicGapResult(
            gap_report_id=gap_rep.id,
            topic_id=t_dna.id,
            attempted_count=0,
            correct_count=0,
            accuracy_pct=0.0,
            status="Not Assessed",
            diagnostic_reason="No diagnostic questions attempted yet for this topic.",
            priority_score=1.5
        )
        gr_enzymes = TopicGapResult(
            gap_report_id=gap_rep.id,
            topic_id=t_enzymes.id,
            attempted_count=0,
            correct_count=0,
            accuracy_pct=0.0,
            status="Not Assessed",
            diagnostic_reason="No diagnostic questions attempted yet for this topic.",
            priority_score=1.5
        )

        db.add_all([gr_photo, gr_cell, gr_genetics, gr_dna, gr_enzymes])
        db.commit()

                                                                              
        plan = RevisionPlan(
            user_id=demo_user.id,
            gap_report_id=gap_rep.id,
            days_remaining=7,
            daily_available_minutes=120,
            is_active=True
        )
        db.add(plan)
        db.commit()
        db.refresh(plan)

                                                                   
        t1 = RevisionTask(
            revision_plan_id=plan.id,
            topic_id=t_photo.id,
            scheduled_day=1,
            task_title="Target Critical Gap: Photosynthesis & Bioenergetics",
            task_description="Review thylakoid light-dependent reactions, photolysis of water, and RuBisCO Calvin cycle mechanisms.",
            duration_minutes=60,
            status="in_progress"
        )
        t2 = RevisionTask(
            revision_plan_id=plan.id,
            topic_id=t_photo.id,
            scheduled_day=1,
            task_title="Diagnostic Practice Re-test: Photosynthesis",
            task_description="Take targeted 5-question re-test to verify resolution of stroma/thylakoid misconceptions.",
            duration_minutes=30,
            status="pending"
        )
                                                                  
        t3 = RevisionTask(
            revision_plan_id=plan.id,
            topic_id=t_cell.id,
            scheduled_day=2,
            task_title="Focused Review: Organelle Specialization",
            task_description="Review vacuolar H+-ATPase proton pumps, lysosomal acid hydrolases, and Golgi trafficking.",
            duration_minutes=45,
            status="pending"
        )
        t4 = RevisionTask(
            revision_plan_id=plan.id,
            topic_id=t_cell.id,
            scheduled_day=2,
            task_title="Diagnostic Re-test: Cell Structure",
            task_description="Test retention of membrane dynamics and organelle biochemistry.",
            duration_minutes=25,
            status="pending"
        )
                                                          
        t5 = RevisionTask(
            revision_plan_id=plan.id,
            topic_id=t_genetics.id,
            scheduled_day=3,
            task_title="Initial Assessment & Review: Genetics Basics",
            task_description="Cover Mendelian inheritance, monohybrid/dihybrid ratios, and take diagnostic quiz.",
            duration_minutes=60,
            status="pending"
        )
                                               
        t6 = RevisionTask(
            revision_plan_id=plan.id,
            topic_id=t_dna.id,
            scheduled_day=4,
            task_title="Initial Assessment & Study: DNA Replication",
            task_description="Master replication fork enzymes (helicase, primase, pol III, ligase).",
            duration_minutes=60,
            status="pending"
        )
                                               
        t7 = RevisionTask(
            revision_plan_id=plan.id,
            topic_id=t_enzymes.id,
            scheduled_day=5,
            task_title="Diagnostic Study: Enzyme Kinetics",
            task_description="Analyze Michaelis-Menten curves, Km shifts in competitive vs allosteric inhibition.",
            duration_minutes=60,
            status="pending"
        )
                                        
        t8 = RevisionTask(
            revision_plan_id=plan.id,
            topic_id=None,
            scheduled_day=7,
            task_title="Comprehensive Final Exam Readiness Diagnostic",
            task_description="Full syllabus 20-question test across all units to confirm 80%+ mastery across all topics.",
            duration_minutes=90,
            status="pending"
        )

        db.add_all([t1, t2, t3, t4, t5, t6, t7, t8])
        db.commit()

        print("[Seeding] Successfully seeded realistic demo walkthrough!")
        print("Demo credentials: student@demo.com / demo123")

    except Exception as e:
        db.rollback()
        print(f"[Seeding] Error during demo seeding: {e}")
        raise
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
