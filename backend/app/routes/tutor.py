from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models.user import User
from ..models.topic import Topic
from ..schemas.report import TutorAskRequest, TutorAskResponse
from ..schemas.quiz import Citation
from ..services.security import get_current_user
from ..services.rag_engine import rag_engine, INSUFFICIENT_CONTEXT_MESSAGE

router = APIRouter(prefix="/tutor", tags=["Grounded Tutor"])

@router.post("/ask", response_model=TutorAskResponse)
def ask_grounded_tutor(
    payload: TutorAskRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query_text = payload.question
    topic_context = ""
    if payload.topic_id:
        topic = db.query(Topic).filter(Topic.id == payload.topic_id, Topic.user_id == current_user.id).first()
        if topic:
            topic_context = f"Topic: {topic.name}. "
            query_text = f"{topic_context}{payload.question}"

                                                                
    retrieved_chunks = rag_engine.stage_a_retrieve(
        query=query_text,
        user_id=current_user.id,
        top_k=4,
        min_relevance=0.1
    )

    if not retrieved_chunks:
        return TutorAskResponse(
            answer=INSUFFICIENT_CONTEXT_MESSAGE,
            citations=[],
            is_grounded=False,
            context_chunks_used=0
        )

                                         
    system_instruction = (
        "You are an academic diagnostic tutor. Answer the student's question clearly, thoroughly, and strictly "
        "using ONLY the provided retrieved context. Do NOT extrapolate or bring in unsupported external knowledge. "
        "If the context does not explicitly cover the question, state that the uploaded materials do not contain "
        "enough information."
    )

    prompt = f"Explain this concept and answer the student's inquiry: '{payload.question}'"

    answer_text, citations_list = rag_engine.stage_b_generate(
        system_instruction=system_instruction,
        prompt=prompt,
        retrieved_chunks=retrieved_chunks
    )

    if not answer_text or answer_text == INSUFFICIENT_CONTEXT_MESSAGE:
                                                                          
        top_content = retrieved_chunks[0]["content"]
        answer_text = f"According to your uploaded notes:\n\n{top_content[:500]}..."

    citations = [Citation(**c) for c in citations_list]

    return TutorAskResponse(
        answer=answer_text,
        citations=citations,
        is_grounded=True,
        context_chunks_used=len(retrieved_chunks)
    )
