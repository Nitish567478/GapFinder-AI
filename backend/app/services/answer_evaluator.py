import json
import re
from typing import Dict, Any, Optional
from ..config import settings
from .rag_engine import rag_engine

def evaluate_student_answer(
    question_text: str,
    question_type: str,
    expected_answer: str,
    student_answer: str,
    source_explanation: str,
    citation: Dict[str, Any],
    topic_name: str = ""
) -> Dict[str, Any]:
    """
    Evaluates a single student answer.
    Returns:
    {
      "is_correct": bool,
      "score": float,
      "feedback": str,
      "misconception": Optional[str],
      "citation": dict
    }
    """
    clean_student = (student_answer or "").strip()
    clean_expected = (expected_answer or "").strip()

                        
    if not clean_student:
        return {
            "is_correct": False,
            "score": 0.0,
            "feedback": "No answer was provided for this question.",
            "misconception": "Unattempted question",
            "citation": citation
        }

                                         
    if question_type == "mcq":
                                         
        is_exact = clean_student.lower() == clean_expected.lower()
        if is_exact:
            return {
                "is_correct": True,
                "score": 1.0,
                "feedback": f"Correct! {source_explanation}",
                "misconception": None,
                "citation": citation
            }
        else:
            return {
                "is_correct": False,
                "score": 0.0,
                "feedback": f"Incorrect. The correct answer is '{clean_expected}'. {source_explanation}",
                "misconception": f"Misidentified the core principle in {topic_name or 'the question'}",
                "citation": citation
            }

                             
                                                                      
    if settings.GEMINI_API_KEY:
        try:
            import google.generativeai as genai
            genai.configure(api_key=settings.GEMINI_API_KEY)
            model = genai.GenerativeModel("gemini-2.5-flash", generation_config={"temperature": 0.1})

            eval_prompt = f"""You are an objective academic evaluator.
Evaluate the student's answer against the expected answer and source explanation.

Question: {question_text}
Expected Answer: {clean_expected}
Source Explanation: {source_explanation}
Student Answer: {clean_student}

Assess if the student's answer demonstrates accurate understanding (exact or semantically equivalent).
Identify any misconception if the student is incorrect.

Respond ONLY with JSON:
{{
  "is_correct": true or false,
  "score": 1.0 or 0.0,
  "feedback": "Constructive feedback explaining the grade",
  "misconception": "Specific misunderstanding or null if correct"
}}
"""
            resp = model.generate_content(eval_prompt)
            clean_text = resp.text.strip()
            if clean_text.startswith("```json"):
                clean_text = clean_text[7:]
            if clean_text.startswith("```"):
                clean_text = clean_text[3:]
            if clean_text.endswith("```"):
                clean_text = clean_text[:-3]
            parsed = json.loads(clean_text.strip())
            return {
                "is_correct": bool(parsed.get("is_correct", False)),
                "score": float(parsed.get("score", 0.0)),
                "feedback": parsed.get("feedback", f"Expected: {clean_expected}"),
                "misconception": parsed.get("misconception") if not parsed.get("is_correct") else None,
                "citation": citation
            }
        except Exception as e:
            print(f"[Evaluator] LLM evaluation error: {e}")

                                                
                                                                      
    def tokenize(text):
        return set(re.findall(r'\b\w{3,}\b', text.lower()))

    student_tokens = tokenize(clean_student)
    expected_tokens = tokenize(clean_expected)
    
    if not expected_tokens:
        overlap_ratio = 1.0 if clean_student else 0.0
    else:
        overlap = student_tokens.intersection(expected_tokens)
        overlap_ratio = len(overlap) / len(expected_tokens)

    if overlap_ratio >= 0.4 or clean_student.lower() in clean_expected.lower():
        return {
            "is_correct": True,
            "score": 1.0,
            "feedback": f"Good job! Your response accurately aligns with the source notes: '{clean_expected}'",
            "misconception": None,
            "citation": citation
        }
    else:
        return {
            "is_correct": False,
            "score": 0.0,
            "feedback": f"Your answer missed the core concepts described in the notes. Expected explanation: '{clean_expected}'.",
            "misconception": f"Incomplete formulation of {topic_name or 'the concept'}",
            "citation": citation
        }
