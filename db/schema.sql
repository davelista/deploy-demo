-- La biblioteca: una tabella sola.
-- Su Neon: SQL Editor → incollate tutto → Run.
-- Dal terminale: psql "$DATABASE_URL" -f db/schema.sql

CREATE TABLE IF NOT EXISTS libri (
    id      SERIAL PRIMARY KEY,
    titolo  VARCHAR(200) NOT NULL,
    autore  VARCHAR(200) NOT NULL,
    anno    INTEGER
);
