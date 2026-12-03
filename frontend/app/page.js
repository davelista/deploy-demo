"use client";

import { useEffect, useState } from "react";
import { leggiLibri } from "../lib/api";

export default function Home() {
  const [libri, setLibri] = useState([]);
  const [caricamento, setCaricamento] = useState(true);
  const [errore, setErrore] = useState(null);

  useEffect(() => {
    leggiLibri()
      .then(setLibri) //setLibri(rispostsa.json)
      .catch((e) => {
        console.error(e);
        setErrore("Non riesco a caricare i libri. Riprova tra poco.");
      })
      .finally(() => setCaricamento(false));
  }, []);

  return (
    <main>
      <h1>La biblioteca</h1>
      <p className="sottotitolo">Neon → FastAPI → Next.js, tutto online.</p>

      {caricamento && <p className="stato">Carico i libri…</p>}
      {errore && <p className="stato errore">{errore}</p>}
      {!caricamento && !errore && libri.length === 0 && (
        <p className="stato">
          Ancora nessun libro: caricate i dati di esempio.
        </p>
      )}

      <ul>
        {libri.map((libro) => (
          <li key={libro.id}>
            <strong>{libro.titolo}</strong>
            <span>
              {libro.autore}
              {libro.anno ? ` · ${libro.anno}` : ""}
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
