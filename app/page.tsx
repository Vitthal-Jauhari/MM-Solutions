import type { Metadata } from "next"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import MainContent from "@/components/main-content"
import CertificationsSection from "@/components/certifications-section"
import WhyChooseUs from "@/components/why-choose-us"
import ProcessSteps from "@/components/process-steps"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "MM Solutions | ISO Certification Consultancy in New Delhi",
  description:
    "MM Solutions is a New Delhi-based consultancy offering ISO certification guidance, compliance support (HACCP, GMP, GLP, SA 8000), training, and implementation services.",
  openGraph: {
    title: "MM Solutions | ISO Certification Consultancy in New Delhi",
    description:
      "End-to-end consultancy for ISO certifications, compliance standards, documentation, implementation, and training across India, the Middle East, and worldwide.",
    url: "/",
    siteName: "MM Solutions",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "MM Solutions | ISO Certification Consultancy in New Delhi",
    description:
      "End-to-end consultancy for ISO certifications, compliance standards, documentation, implementation, and training.",
  },
}

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "MM Solutions",
  url: "https://mmsolutions.co.in",
  description:
    "New Delhi-based consultancy providing ISO certification guidance, compliance advisory, documentation, implementation, and training services.",
  telephone: "+91-8506070721",
  email: "info@mmsolutions.co.in",
  address: {
    "@type": "PostalAddress",
    streetAddress: "217, LSC, Jaina Tower-III, A1 Janakpuri",
    addressLocality: "New Delhi",
    postalCode: "110058",
    addressCountry: "IN",
  },
  areaServed: ["India", "Middle East", "Worldwide"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "09:00",
      closes: "13:00",
    },
  ],
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Header />
      <main>
        <HeroSection />
        <MainContent />
        <CertificationsSection />
        <WhyChooseUs />
        <ProcessSteps />
      </main>
      <Footer />
    </div>
  )
}
