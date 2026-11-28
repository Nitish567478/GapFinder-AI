import json
import re
from typing import List, Dict, Any, Optional
from sqlalchemy.orm import Session
from ..config import settings
from ..models.document import Document, DocumentChunk
from ..models.topic import Topic, PastPaperQuestion

def extract_topics_from_syllabus(syllabus_text: str) -> List[Dict[str, Any]]:
    """
    Extracts hierarchical topics and subtopics from syllabus text.
    Uses Gemini if key available, else structural heuristic parser.
    """
    if settings.GEMINI_API_KEY:
        try:
            import google.generativeai as genai
            genai.configure(api_key=settings.GEMINI_API_KEY)
            model = genai.GenerativeModel("gemini-2.5-flash")
            
            prompt = f"""You are an academic curriculum analyzer. Extract the exact hierarchical topics and subtopics from the following syllabus text.
DO NOT hallucinate or invent topics outside the syllabus.

SYLLABUS CONTENT:
{syllabus_text[:8000]}

Respond ONLY with a JSON array of topic objects matching this schema:
[
  {{
    "name": "Topic Name",
    "description": "Brief description from syllabus",
    "subtopics": [
      {{
        "name": "Subtopic Name",
        "description": "Brief description"
      }}
    ]
  }}
]
"""
            response = model.generate_content(prompt)
            text = response.text.strip()
                                           
            if text.startswith("```json"):
                text = text[7:]
            if text.startswith("```"):
                text = text[3:]
            if text.endswith("```"):
                text = text[:-3]
            data = json.loads(text.strip())
            if isinstance(data, list) and len(data) > 0:
                return data
        except Exception as e:
            print(f"[TopicMapper] Gemini extraction fallback: {e}")

                                        
    topics = []
    lines = [line.strip() for line in syllabus_text.split("\n") if line.strip()]
    
    current_topic = None
    
    for line in lines:
                                                                                                                        
        unit_match = re.match(r'^(?:Unit|Chapter|Module|Topic|\d+[\.\)])\s*[:\-]?\s*(.+)', line, re.IGNORECASE)
        sub_match = re.match(r'^(?:[a-zA-Z][\.\)]|\-|\*|\•)\s*(.+)', line)
        
        if unit_match:
            topic_name = unit_match.group(1).strip()
                                                    
            topic_name = re.sub(r'[\.\:\;]+$', '', topic_name)
            current_topic = {
                "name": topic_name[:80],
                "description": f"Syllabus core module: {topic_name}",
                "subtopics": []
            }
            topics.append(current_topic)
        elif sub_match and current_topic:
            sub_name = sub_match.group(1).strip()
            if len(sub_name) > 3:
                current_topic["subtopics"].append({
                    "name": sub_name[:80],
                    "description": f"Subtopic of {current_topic['name']}"
                })
        elif len(line) < 60 and not line.endswith(".") and line.isupper() and len(line) > 4:
            current_topic = {
                "name": line.title()[:80],
                "description": f"Major subject area: {line.title()}",
                "subtopics": []
            }
            topics.append(current_topic)

                                                                                               
    if not topics:
        paragraphs = [p.strip() for p in syllabus_text.split("\n\n") if len(p.strip()) > 30]
        for idx, p in enumerate(paragraphs[:6]):
            first_line = p.split("\n")[0][:60]
            topics.append({
                "name": first_line,
                "description": p[:150],
                "subtopics": []
            })
            
    return topics

def map_past_paper_questions(
    questions_text: str,
    topics: List[Topic],
    user_id: str,
    document_id: str,
    page_number: int = 1
) -> List[Dict[str, Any]]:
    """
    Extracts individual questions from past papers and maps them to syllabus topics.
    """
                                                                                          
    question_pattern = re.compile(r'(?:(?:^|\n)(?:Q(?:uestion)?\s*\d+[\.\:]?|\d+[\.\)]))\s*(.+?)(?=(?:\n(?:Q(?:uestion)?\s*\d+[\.\:]?|\d+[\.\)]))|\Z)', re.DOTALL | re.IGNORECASE)
    matches = question_pattern.findall(questions_text)

    if not matches:
                                                                            
        matches = [p.strip() for p in questions_text.split("\n\n") if len(p.strip()) > 20 and "?" in p]

    mapped_questions = []

    for q_text in matches:
        clean_q = q_text.strip()
        if len(clean_q) < 15:
            continue

        best_topic = None
        best_score = 0.0

        clean_lower = clean_q.lower()
        for t in topics:
            score = 0.0
            words = [w.lower() for w in re.findall(r'\b\w{4,}\b', t.name)]
            for w in words:
                if w in clean_lower:
                    score += 1.0
            if t.description:
                desc_words = [w.lower() for w in re.findall(r'\b\w{4,}\b', t.description)]
                for dw in desc_words:
                    if dw in clean_lower:
                        score += 0.5

            if score > best_score:
                best_score = score
                best_topic = t

        confidence = min(0.95, round(best_score * 0.35 + (0.3 if best_score > 0 else 0.1), 2))

        mapped_questions.append({
            "user_id": user_id,
            "document_id": document_id,
            "topic_id": best_topic.id if best_topic else (topics[0].id if topics else None),
            "question_text": clean_q,
            "page_number": page_number,
            "mapping_confidence": confidence
        })

    return mapped_questions
