from sqlalchemy import Column, Integer, String

from database import Base


class Libro(Base):
    __tablename__ = "libri"

    id = Column(Integer, primary_key=True)
    titolo = Column(String(200), nullable=False)
    autore = Column(String(200), nullable=False)
    anno = Column(Integer)
