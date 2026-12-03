# La biblioteca · il progettino del deploy

Una tabella su **Neon**, un'API **FastAPI** su Vercel, una pagina **Next.js** su Vercel.
È lo stesso giro delle slide del Giorno 19, in piccolo.

```
demo-deploy/
├── db/
│   ├── schema.sql          ← la tabella libri
│   └── dati_esempio.sql    ← cinque libri
├── backend/                ← Root Directory del progetto Vercel «backend»
│   ├── main.py             ← app = FastAPI(): GET /libri, POST /libri, CORS
│   ├── database.py         ← DATABASE_URL e pool_pre_ping
│   ├── models.py
│   ├── requirements.txt
│   └── .env.example
└── frontend/               ← Root Directory del progetto Vercel «frontend»
    ├── app/page.js         ← la pagina: carica i libri con useEffect
    ├── lib/api.js          ← NEXT_PUBLIC_API_URL
    ├── package.json
    └── .env.example
```

## 0. Prima di tutto, in locale

```bash
# il database: in locale il vostro Postgres
createdb biblioteca
psql biblioteca -f db/schema.sql
psql biblioteca -f db/dati_esempio.sql

# il backend
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env          # controllate DATABASE_URL
uvicorn main:app --reload     # http://localhost:8000/docs

# il frontend, in un altro terminale
cd frontend
npm install                   # crea package-lock.json: va nel repo
cp .env.example .env.local
npm run dev                   # http://localhost:3000
```

Poi su GitHub: un repo con tutta la cartella, push su `main`.

## 1. Neon

1. neon.com → Sign up con GitHub.
2. New Project: un nome, regione **AWS Europe Central 1 (Frankfurt)**.
3. Connect → **Connection pooling** acceso → copiate l'URL (quello con `-pooler`).
4. SQL Editor: incollate `db/schema.sql` → Run. Poi `db/dati_esempio.sql` → Run.
5. Tables: la tabella `libri` c'è, con cinque righe.

## 2. Il backend su Vercel

1. vercel.com → Add New → Project → il repo → Import.
2. Root Directory: **backend**. Il framework (FastAPI) lo riconosce da solo.
3. Environment Variables: `DATABASE_URL` = l'URL di Neon.
4. Deploy.
5. Settings → Functions → Function Regions: **Frankfurt (fra1)** → Save → Deployments → ⋯ → Redeploy.
6. Prova: `https://il-tuo-backend.vercel.app/docs` → GET /libri → 200 con i cinque libri.

## 3. Il frontend su Vercel

1. Add New → Project → **lo stesso repo** → Import.
2. Root Directory: **frontend**. Framework: Next.js.
3. Environment Variables: `NEXT_PUBLIC_API_URL` = `https://il-tuo-backend.vercel.app` (senza barra finale).
4. Deploy, poi copiate l'indirizzo del frontend.
5. La pagina si apre ma dice «Non riesco a caricare i libri»: in console c'è l'errore CORS. È previsto.

## 4. Il CORS

1. Progetto **backend** → Settings → Environment Variables:
   `ORIGINI_CONSENTITE` = `http://localhost:3000,https://il-tuo-frontend.vercel.app`
2. Deployments → ⋯ → Redeploy.
3. Ricaricate il frontend: arrivano i libri.

## Per far vedere gli errori delle slide

| Volete mostrare… | Fate così |
|---|---|
| `KeyError: 'DATABASE_URL'` | Primo deploy del backend senza la variabile |
| `relation "libri" does not exist` | Backend online prima di lanciare `schema.sql` su Neon |
| L'errore CORS | Il frontend prima di `ORIGINI_CONSENTITE` (succede da solo) |
| `undefined/libri` in Network | Primo deploy del frontend senza `NEXT_PUBLIC_API_URL` |
| La POST che scrive | /docs → POST /libri → poi Neon → Tables: la riga nuova c'è |
