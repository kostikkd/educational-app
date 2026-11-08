import type { Metadata } from "next"
import "./globals.css"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { UserProvider } from "@/context/UserContext"
import { AppShell } from "@/components/layout/AppShell"

export const metadata: Metadata = {
  title: "GameLearning — Дослідження впливу гейміфікації на навчання",
  description: "Науковий проєкт для перевірки впливу гейміфікованих механік на результативність та мотивацію навчання",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon.png" },
      { url: "/favicon.ico" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
  },
  manifest: "/site.webmanifest",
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
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
