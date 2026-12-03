// L'indirizzo dell'API arriva da una variabile:
// in locale da .env.local, online dal pannello di Vercel (progetto frontend).
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function leggiLibri() {
  const risposta = await fetch(`${API_URL}/libri`);
  if (!risposta.ok) throw new Error(risposta.status);
  return risposta.json();
}
