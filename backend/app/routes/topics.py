from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..models.user import User
from ..models.document import Document, DocumentChunk
from ..models.topic import Topic, PastPaperQuestion
from ..schemas.topic import TopicCreate, TopicUpdate, TopicResponse, PastPaperQuestionResponse, PastPaperMapRequest
from ..services.security import get_current_user
from ..services.topic_mapper import extract_topics_from_syllabus, map_past_paper_questions

router = APIRouter(prefix="", tags=["Topics & Past Papers"])

@router.post("/topics/generate", response_model=List[TopicResponse])
def generate_topics(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
                                                           
    syllabus_docs = db.query(Document).filter(
        Document.user_id == current_user.id,
        Document.doc_type == "syllabus",
        Document.status == "Indexed"
    ).all()

    if not syllabus_docs:
        raise HTTPException(
            status_code=400,
            detail="No indexed syllabus documents found. Please upload a syllabus first under 'My Materials'."
        )

                           
    syllabus_text = ""
    for doc in syllabus_docs:
        chunks = db.query(DocumentChunk).filter(
            DocumentChunk.document_id == doc.id
        ).order_by(DocumentChunk.chunk_index).all()
        syllabus_text += "\n\n".join([c.content for c in chunks])

    extracted_structure = extract_topics_from_syllabus(syllabus_text)
    if not extracted_structure:
        raise HTTPException(
            status_code=422,
            detail="Could not extract structured topics from the uploaded syllabus. Please verify the syllabus text."
        )

    created_topics = []
    for item in extracted_structure:
                             
        parent_topic = Topic(
            user_id=current_user.id,
            name=item["name"],
            description=item.get("description", ""),
            exam_weightage=1.0,
            past_paper_frequency=0
        )
        db.add(parent_topic)
        db.commit()
        db.refresh(parent_topic)

                                 
        for sub in item.get("subtopics", []):
            sub_topic = Topic(
                user_id=current_user.id,
                name=sub["name"],
                parent_topic_id=parent_topic.id,
                description=sub.get("description", ""),
                exam_weightage=1.0,
                past_paper_frequency=0
            )
            db.add(sub_topic)
        
        db.commit()
        created_topics.append(parent_topic)

                                  
    return get_topics(db=db, current_user=current_user)

@router.get("/topics", response_model=List[TopicResponse])
def get_topics(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
                       
    root_topics = db.query(Topic).filter(
        Topic.user_id == current_user.id,
        Topic.parent_topic_id == None
    ).order_by(Topic.name).all()

    response = []
    for rt in root_topics:
        subtopics = db.query(Topic).filter(
            Topic.user_id == current_user.id,
            Topic.parent_topic_id == rt.id
        ).order_by(Topic.name).all()

        rt_dict = {
            "id": rt.id,
            "user_id": rt.user_id,
            "name": rt.name,
            "parent_topic_id": rt.parent_topic_id,
            "description": rt.description,
            "past_paper_frequency": rt.past_paper_frequency or 0,
            "exam_weightage": rt.exam_weightage or 1.0,
            "created_at": rt.created_at,
            "subtopics": [
                {
                    "id": st.id,
                    "user_id": st.user_id,
                    "name": st.name,
                    "parent_topic_id": st.parent_topic_id,
                    "description": st.description,
                    "past_paper_frequency": st.past_paper_frequency or 0,
                    "exam_weightage": st.exam_weightage or 1.0,
                    "created_at": st.created_at,
                    "subtopics": []
                }
                for st in subtopics
            ]
        }
        response.append(rt_dict)

    return response

@router.patch("/topics/{topic_id}", response_model=TopicResponse)
def update_topic(
    topic_id: str,
    payload: TopicUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    topic = db.query(Topic).filter(Topic.id == topic_id, Topic.user_id == current_user.id).first()
    if not topic:
        raise HTTPException(status_code=404, detail="Topic not found")

    if payload.name is not None:
        topic.name = payload.name
    if payload.description is not None:
        topic.description = payload.description
    if payload.exam_weightage is not None:
        topic.exam_weightage = payload.exam_weightage
    if payload.parent_topic_id is not None:
        topic.parent_topic_id = payload.parent_topic_id

    db.commit()
    db.refresh(topic)

    subtopics = db.query(Topic).filter(Topic.parent_topic_id == topic.id).all()
    return {
        "id": topic.id,
        "user_id": topic.user_id,
        "name": topic.name,
        "parent_topic_id": topic.parent_topic_id,
        "description": topic.description,
        "past_paper_frequency": topic.past_paper_frequency,
        "exam_weightage": topic.exam_weightage,
        "created_at": topic.created_at,
        "subtopics": [
            {
                "id": st.id,
                "user_id": st.user_id,
                "name": st.name,
                "parent_topic_id": st.parent_topic_id,
                "description": st.description,
                "past_paper_frequency": st.past_paper_frequency,
                "exam_weightage": st.exam_weightage,
                "created_at": st.created_at,
                "subtopics": []
            }
            for st in subtopics
        ]
    }

@router.post("/past-papers/map")
def map_past_papers(
    req: PastPaperMapRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    topics = db.query(Topic).filter(Topic.user_id == current_user.id).all()
    if not topics:
        raise HTTPException(
            status_code=400,
            detail="No topics found. Please generate topics from your syllabus first."
        )

                                
    doc_query = db.query(Document).filter(
        Document.user_id == current_user.id,
        Document.doc_type == "past_paper",
        Document.status == "Indexed"
    )
    if req.document_id:
        doc_query = doc_query.filter(Document.id == req.document_id)

    past_paper_docs = doc_query.all()
    if not past_paper_docs:
        raise HTTPException(
            status_code=400,
            detail="No indexed past paper documents found. Upload past paper files under 'My Materials'."
        )

    all_mapped_questions = []

    for doc in past_paper_docs:
                                                                   
        db.query(PastPaperQuestion).filter(
            PastPaperQuestion.document_id == doc.id,
            PastPaperQuestion.user_id == current_user.id
        ).delete()

        chunks = db.query(DocumentChunk).filter(DocumentChunk.document_id == doc.id).all()
        full_text = "\n\n".join([c.content for c in chunks])
        
        extracted = map_past_paper_questions(
            questions_text=full_text,
            topics=topics,
            user_id=current_user.id,
            document_id=doc.id,
            page_number=chunks[0].page_number if chunks else 1
        )

        for q in extracted:
            db_q = PastPaperQuestion(**q)
            db.add(db_q)
            all_mapped_questions.append(db_q)

    db.commit()

                                                        
    for t in topics:
        freq = db.query(PastPaperQuestion).filter(
            PastPaperQuestion.topic_id == t.id,
            PastPaperQuestion.user_id == current_user.id
        ).count()
        t.past_paper_frequency = freq
                                                                                    
        t.exam_weightage = round(1.0 + (freq * 0.5), 1)

    db.commit()

    return {
        "message": f"Successfully extracted and mapped {len(all_mapped_questions)} past paper questions.",
        "mapped_count": len(all_mapped_questions),
        "topics_updated": len(topics)
    }

@router.get("/past-papers/questions", response_model=List[PastPaperQuestionResponse])
def get_past_paper_questions(
    topic_id: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = db.query(PastPaperQuestion).filter(PastPaperQuestion.user_id == current_user.id)
    if topic_id:
        query = query.filter(PastPaperQuestion.topic_id == topic_id)
    return query.all()
