import type React from "react"
import type { Metadata, Metadata } from "next"
import { Inter } from "next/font/google"
import WhatsAppButton from "@/components/whatsapp-button"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://mmsolutions.co.in"),
  title: "ISO Certification Services in New Delhi || MM Solutions",
  description: "MM Solutions offers ISO certification services including ISO 9001, ISO 14001 and ISO 45001. Contact our team in New Delhi.",
  alternates: { canonical: "./" },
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
