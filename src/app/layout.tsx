import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StudyQuest — Платформа навчання та тестів",
  description: "Мінімалістична платформа інтерактивного навчання з гейміфікацією",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk" className="h-full antialiased font-sans">
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-foreground/15">
        {children}
      </body>
    </html>
  );
}
