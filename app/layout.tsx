import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import WhatsAppButton from "@/components/whatsapp-button"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "MM Solutions - ISO Certification Services",
  description:
    "Professional ISO certification services including ISO 9001, ISO 14001, ISO 45001 and more. Get certified with our expert team.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  )
}
