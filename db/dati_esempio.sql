-- Dati di esempio: si caricano una volta, dopo schema.sql.
-- Su Neon: SQL Editor → incollate tutto → Run.
-- Dal terminale: psql "$DATABASE_URL" -f db/dati_esempio.sql

INSERT INTO libri (titolo, autore, anno) VALUES
    ('Il nome della rosa', 'Umberto Eco', 1980),
    ('Le città invisibili', 'Italo Calvino', 1972),
    ('Lessico famigliare', 'Natalia Ginzburg', 1963),
    ('Il barone rampante', 'Italo Calvino', 1957),
    ('La storia', 'Elsa Morante', 1974);
