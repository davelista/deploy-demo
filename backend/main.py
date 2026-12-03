import os

from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database import get_db
from models import Libro

app = FastAPI(title="La biblioteca")

# In locale vale il default (il frontend Next.js su 3000).
# Su Vercel: ORIGINI_CONSENTITE=http://localhost:3000,https://il-tuo-frontend.vercel.app
ORIGINI = os.getenv(
    "ORIGINI_CONSENTITE",
    "http://localhost:3000",
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ORIGINI,
    allow_methods=["*"],
    allow_headers=["*"],
)


class LibroIn(BaseModel):
    titolo: str
    autore: str
    anno: int | None = None


class LibroOut(LibroIn):
    id: int

    model_config = {"from_attributes": True}


@app.get("/")
def salute():
    return {"stato": "ok", "documentazione": "/docs"}


@app.get("/libri", response_model=list[LibroOut])
def leggi_libri(db: Session = Depends(get_db)):
    return db.query(Libro).order_by(Libro.id).all()


@app.post("/libri", response_model=LibroOut, status_code=201)
def crea_libro(dati: LibroIn, db: Session = Depends(get_db)):
    libro = Libro(**dati.model_dump())
    db.add(libro)
    db.commit()
    db.refresh(libro)
    return libro
