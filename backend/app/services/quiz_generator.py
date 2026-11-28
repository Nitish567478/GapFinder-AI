import json
import re
from typing import List, Dict, Any, Optional
from .rag_engine import rag_engine, INSUFFICIENT_CONTEXT_MESSAGE

def generate_questions_for_topic(
    topic_id: str,
    topic_name: str,
    user_id: str,
    num_questions: int = 2
) -> List[Dict[str, Any]]:
    """
    Stage A: Retrieves source chunks for topic_name.
    Stage B: Generates grounded diagnostic questions with citations.
    """
    chunks = rag_engine.stage_a_retrieve(
        query=f"Topic: {topic_name}. Concepts, definitions, mechanisms, equations, and principles.",
        user_id=user_id,
        top_k=4
    )

    if not chunks:
                                                                                                         
        return []

    top_chunk = chunks[0]
    citation = {
        "filename": top_chunk["metadata"].get("filename", "Study Notes.pdf"),
        "page_number": int(top_chunk["metadata"].get("page_number", 1) or 1),
        "section_heading": top_chunk["metadata"].get("section_heading", topic_name)
    }
    chunk_ids = [f"{top_chunk['metadata'].get('document_id', 'doc')}_{top_chunk['metadata'].get('chunk_index', 0)}"]

    system_instruction = (
        "You are an academic diagnostic test creator. Your job is to create diagnostic questions "
        "that accurately test student comprehension of specific topics based exclusively on the provided text."
    )

    prompt = f"""Generate {num_questions} diagnostic questions (at least 1 multiple-choice MCQ and 1 short-answer question) testing '{topic_name}'.
For MCQ, provide exactly 4 options: one correct answer and three plausible misconceptions or distractors found in the context.
Include an explanation referencing the text.

Respond ONLY with a JSON array:
[
  {{
    "question_type": "mcq",
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correct_answer": "Option A",
    "explanation": "Detailed explanation based strictly on source text."
  }},
  {{
    "question_type": "short_answer",
    "question": "Question text here?",
    "options": null,
    "correct_answer": "Concise factual answer from text",
    "explanation": "Detailed explanation based strictly on source text."
  }}
]
"""

    text_resp, citations_list = rag_engine.stage_b_generate(
        system_instruction=system_instruction,
        prompt=prompt,
        retrieved_chunks=chunks
    )

    if text_resp and text_resp != INSUFFICIENT_CONTEXT_MESSAGE:
        try:
                                           
            clean = text_resp.strip()
            if clean.startswith("```json"):
                clean = clean[7:]
            if clean.startswith("```"):
                clean = clean[3:]
            if clean.endswith("```"):
                clean = clean[:-3]
            parsed = json.loads(clean.strip())
            if isinstance(parsed, list) and len(parsed) > 0:
                results = []
                for q in parsed:
                    results.append({
                        "topic_id": topic_id,
                        "question_type": q.get("question_type", "mcq"),
                        "question_text": q.get("question", f"Diagnostic question on {topic_name}"),
                        "options": q.get("options"),
                        "expected_answer": q.get("correct_answer", ""),
                        "explanation": q.get("explanation", f"Derived from {citation['filename']}, Page {citation['page_number']}"),
                        "citation": citation,
                        "source_chunk_ids": chunk_ids
                    })
                return results
        except Exception as e:
            print(f"[QuizGen] Error parsing LLM quiz JSON: {e}")

                                               
                                                               
    generated = []
    content = top_chunk["content"]
    sentences = [s.strip() for s in re.split(r'\. |\n', content) if len(s.strip()) > 35]

    if len(sentences) >= 1:
        s1 = sentences[0]
                                      
        generated.append({
            "topic_id": topic_id,
            "question_type": "mcq",
            "question_text": f"According to the source material on {topic_name}, which statement is accurate?",
            "options": [
                s1,
                f"The source indicates {topic_name} operates inversely to standard principles.",
                f"There is no documented interaction within {topic_name} in the provided notes.",
                f"{topic_name} is only applicable under hypothetical conditions."
            ],
            "expected_answer": s1,
            "explanation": f"The source explicitly notes: '{s1}' ({citation['filename']}, Page {citation['page_number']}).",
            "citation": citation,
            "source_chunk_ids": chunk_ids
        })

    if len(sentences) >= 2 and num_questions > 1:
        s2 = sentences[1]
        words = s2.split()
        key_term = words[0] if len(words) > 0 else topic_name
        generated.append({
            "topic_id": topic_id,
            "question_type": "short_answer",
            "question_text": f"In the context of {topic_name}, what key concept or mechanism is described regarding '{' '.join(words[:4])}...'?",
            "options": None,
            "expected_answer": s2,
            "explanation": f"As documented on Page {citation['page_number']} of {citation['filename']}: '{s2}'.",
            "citation": citation,
            "source_chunk_ids": chunk_ids
        })

    return generated
