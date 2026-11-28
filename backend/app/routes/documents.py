import os
import shutil
import uuid
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status
from sqlalchemy.orm import Session
from ..config import settings
from ..database import get_db
from ..models.user import User
from ..models.document import Document, DocumentChunk
from ..schemas.document import DocumentResponse
from ..services.security import get_current_user
from ..services.ingestion import extract_text_from_file, IngestionError
from ..services.chunking import chunk_pages_data
from ..services.embeddings import vector_store

router = APIRouter(prefix="/documents", tags=["Documents"])

VALID_DOC_TYPES = ["syllabus", "study_material", "past_paper"]

@router.post("/upload")
async def upload_document(
    file: UploadFile = File(...),
    doc_type: str = Form("study_material"),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if doc_type not in VALID_DOC_TYPES:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid doc_type '{doc_type}'. Must be one of: {', '.join(VALID_DOC_TYPES)}"
        )

    filename = file.filename
    ext = os.path.splitext(filename)[1].lower()
    if ext not in [".pdf", ".txt"]:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file format '{ext}'. Only PDF (.pdf) and Plain Text (.txt) files are supported."
        )

                                               
    user_upload_dir = os.path.join(settings.UPLOAD_DIR, current_user.id)
    os.makedirs(user_upload_dir, exist_ok=True)
    saved_filename = f"{uuid.uuid4()}_{filename}"
    saved_path = os.path.join(user_upload_dir, saved_filename)

    with open(saved_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

                            
    doc_record = Document(
        user_id=current_user.id,
        filename=filename,
        stored_path=saved_path,
        doc_type=doc_type,
        status="Processing"
    )
    db.add(doc_record)
    db.commit()
    db.refresh(doc_record)

    try:
        pages_data = extract_text_from_file(saved_path, filename)
        chunks = chunk_pages_data(
            pages_data=pages_data,
            user_id=current_user.id,
            document_id=doc_record.id,
            filename=filename,
            doc_type=doc_type
        )

        if not chunks:
            doc_record.status = "Failed"
            db.commit()
            raise HTTPException(status_code=400, detail="No readable content could be extracted from this document.")

                                 
        db_chunks = []
        for c in chunks:
            db_chunk = DocumentChunk(
                document_id=doc_record.id,
                user_id=current_user.id,
                chunk_index=c["chunk_index"],
                content=c["content"],
                page_number=c.get("page_number", 1),
                section_heading=c.get("section_heading", "Section"),
                vector_id=f"{doc_record.id}_{c['chunk_index']}"
            )
            db_chunks.append(db_chunk)

        db.bulk_save_objects(db_chunks)

                                        
        vector_store.add_chunks(chunks)

        doc_record.status = "Indexed"
        db.commit()
        db.refresh(doc_record)

        return {
            "id": doc_record.id,
            "filename": doc_record.filename,
            "doc_type": doc_record.doc_type,
            "status": doc_record.status,
            "chunks_extracted": len(chunks),
            "message": f"Document '{filename}' successfully parsed and indexed."
        }

    except IngestionError as ie:
        doc_record.status = "Failed"
        db.commit()
        raise HTTPException(status_code=400, detail=str(ie))
    except Exception as e:
        doc_record.status = "Failed"
        db.commit()
        raise HTTPException(status_code=500, detail=f"Processing failed: {str(e)}")

@router.get("", response_model=List[DocumentResponse])
def list_documents(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    docs = db.query(Document).filter(Document.user_id == current_user.id).order_by(Document.created_at.desc()).all()
    results = []
    for d in docs:
        chunk_count = db.query(DocumentChunk).filter(DocumentChunk.document_id == d.id).count()
        results.append({
            "id": d.id,
            "user_id": d.user_id,
            "filename": d.filename,
            "doc_type": d.doc_type,
            "status": d.status,
            "chunk_count": chunk_count,
            "created_at": d.created_at
        })
    return results

@router.get("/{document_id}")
def get_document(
    document_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    doc = db.query(Document).filter(Document.id == document_id, Document.user_id == current_user.id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
        
    chunks = db.query(DocumentChunk).filter(DocumentChunk.document_id == doc.id).order_by(DocumentChunk.chunk_index).all()
    return {
        "id": doc.id,
        "filename": doc.filename,
        "doc_type": doc.doc_type,
        "status": doc.status,
        "created_at": doc.created_at,
        "chunk_count": len(chunks),
        "sample_chunks": [
            {
                "chunk_index": c.chunk_index,
                "page_number": c.page_number,
                "section_heading": c.section_heading,
                "preview": c.content[:180] + "..." if len(c.content) > 180 else c.content
            }
            for c in chunks[:5]
        ]
    }

@router.delete("/{document_id}")
def delete_document(
    document_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    doc = db.query(Document).filter(Document.id == document_id, Document.user_id == current_user.id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")

                              
    vector_store.delete_document(document_id=doc.id, user_id=current_user.id)

                                           
    if os.path.exists(doc.stored_path):
        try:
            os.remove(doc.stored_path)
        except Exception:
            pass

    db.delete(doc)
    db.commit()
    return {"message": f"Document '{doc.filename}' and its embeddings were deleted successfully."}

@router.post("/{document_id}/process")
def reprocess_document(
    document_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    doc = db.query(Document).filter(Document.id == document_id, Document.user_id == current_user.id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
        
    if not os.path.exists(doc.stored_path):
        raise HTTPException(status_code=404, detail="Original document file not found on disk")

                      
    db.query(DocumentChunk).filter(DocumentChunk.document_id == doc.id).delete()
    vector_store.delete_document(document_id=doc.id, user_id=current_user.id)
    
    pages_data = extract_text_from_file(doc.stored_path, doc.filename)
    chunks = chunk_pages_data(
        pages_data=pages_data,
        user_id=current_user.id,
        document_id=doc.id,
        filename=doc.filename,
        doc_type=doc.doc_type
    )
    
    for c in chunks:
        db.add(DocumentChunk(
            document_id=doc.id,
            user_id=current_user.id,
            chunk_index=c["chunk_index"],
            content=c["content"],
            page_number=c.get("page_number", 1),
            section_heading=c.get("section_heading", "Section"),
            vector_id=f"{doc.id}_{c['chunk_index']}"
        ))
        
    vector_store.add_chunks(chunks)
    doc.status = "Indexed"
    db.commit()
    return {"message": "Reprocessed successfully", "chunk_count": len(chunks)}
