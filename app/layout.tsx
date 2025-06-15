import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "next-themes"
import {ClerkProvider} from '@clerk/nextjs'
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "GuruCool - Find Your Perfect Guru",
  description:
    "Connect with qualified tutors for personalized learning. Choose from online or in-person sessions across all subjects.",
  generator: "v0.dev",
  keywords: ["tutoring", "education", "online learning", "tutors", "academic help"],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider>
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
    </ClerkProvider>
  )
}
