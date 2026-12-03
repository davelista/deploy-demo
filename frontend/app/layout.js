import "./globals.css";

export const metadata = {
  title: "La biblioteca",
  description: "Il progettino del deploy: Neon, FastAPI e Next.js su Vercel",
};

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
