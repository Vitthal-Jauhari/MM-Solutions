import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import WhatsAppButton from "@/components/whatsapp-button"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mmsolutions.co.in"),
  title: "CMMI V3.0 Consulting & ISO Certification Services || MM Solutions",
  description:
    "MM Solutions offers CMMI V3.0 appraisal consulting (Level 3, Level 5, DEV & SVC) and ISO certification services in New Delhi, India, and worldwide.",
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
