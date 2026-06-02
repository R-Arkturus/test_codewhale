import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gestor de Personas",
  description: "Administrador de personas con Next.js y Firebase",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen flex flex-col">
        <header className="bg-primary text-white p-4">
          <div className="max-w-4xl mx-auto px-container">
            <h1 className="text-xl font-bold font-heading">Gestor de Personas</h1>
          </div>
        </header>
        <main className="flex-1 max-w-4xl mx-auto w-full px-container py-8">
          {children}
        </main>
        <footer className="bg-surface border-t border-gray-200 p-4 text-center text-text-muted text-sm">
          &copy; {new Date().getFullYear()} Gestor de Personas
        </footer>
      </body>
    </html>
  );
}
