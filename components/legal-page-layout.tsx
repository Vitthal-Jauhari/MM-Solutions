import type React from "react"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"

interface LegalPageLayoutProps {
  title: string
  breadcrumb: string
  lastUpdated: string
  children: React.ReactNode
}

export default function LegalPageLayout({ title, breadcrumb, lastUpdated, children }: LegalPageLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="bg-gradient-to-r from-[#033097] via-blue-600 to-blue-800 py-12 md:py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <nav aria-label="Breadcrumb" className="text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="mx-2">•</span>
            <span>{breadcrumb}</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">{title}</h1>
          <p className="text-sm text-blue-100">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <main className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <article className="mx-auto max-w-4xl rounded-lg border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
            <div className="space-y-8 text-gray-700 leading-relaxed">{children}</div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  )
}
