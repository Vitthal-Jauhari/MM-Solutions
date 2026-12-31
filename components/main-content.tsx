import Link from "next/link"
import ContactForm from "@/components/contact-form"
import { Button } from "@/components/ui/button"

export default function MainContent() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="min-w-0 space-y-6">
            <h2 className="text-3xl font-bold text-[#033097] mb-6">About MM Solutions</h2>

            <div className="prose prose-gray max-w-none">
              <p className="text-gray-600 leading-relaxed mb-4">
                MM Solutions is a New Delhi-based consultancy offering ISO certification guidance, process
                implementation, training, and compliance support at competitive rates. Working with experienced,
                independent certification bodies, we support businesses across India, the Middle East, and worldwide in
                sectors such as manufacturing, IT, healthcare, and food safety.
              </p>

              <p className="text-gray-600 leading-relaxed mb-6">
                We assist organizations with documentation, implementation, and audit readiness across standards
                including ISO 9001, ISO 14001, ISO 45001, ISO 22000, ISO 27001, HACCP, GMP, GLP, and SA 8000, along
                with ISO training and company registration services (Pvt Ltd, LLP, OPC, Partnership, and GST).
              </p>
            </div>

            <Button
              asChild
              className="bg-gradient-to-r from-[#033097] to-blue-600 hover:from-blue-800 hover:to-blue-700 text-white px-8 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <Link href="/contact">Contact Now →</Link>
            </Button>

            <div className="mt-12">
              <h3 className="text-2xl font-bold text-[#033097] mb-4">ISO Certification Cost</h3>
              <p className="text-gray-600 leading-relaxed">
                Various factors decide cost of certification like accreditation, board, certification body etc. We deal
                in both IAF (International Accreditation Forum) and Non-IAF certificates. IAF accredited certificates
                are valid for international recognition and compliance.
              </p>
            </div>
          </div>

          <div className="min-w-0 lg:pl-8">
            <ContactForm isHomepage={true} />
          </div>
        </div>
      </div>
    </section>
  )
}
