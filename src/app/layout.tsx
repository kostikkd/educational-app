import type { Metadata } from "next"
import "./globals.css"
import { UserProvider } from "@/context/UserContext"
import { AppShell } from "@/components/layout/AppShell"

export const metadata: Metadata = {
  title: "StudyQuest — Платформа навчання та тестів (МАН)",
  description: "Академічна платформа для дослідницької роботи МАН з гейміфікованим та контрольним режимами",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="uk" className="h-full antialiased font-sans">
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-foreground/15">
        <UserProvider>
          <AppShell>{children}</AppShell>
        </UserProvider>
      </body>
    </html>
  )
}
