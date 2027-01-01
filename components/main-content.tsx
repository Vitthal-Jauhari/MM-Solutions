import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import ContactForm from "@/components/contact-form"
import { Button } from "@/components/ui/button"

const coreServices = [
  {
    title: "ISO Certification Consultancy",
    description: "Gap analysis, documentation, implementation, and audit readiness for major ISO standards.",
  },
  {
    title: "Compliance & Industry Standards",
    description: "Advisory support for HACCP, GMP, GLP, and SA 8000 management requirements.",
  },
  {
    title: "Training & Internal Audits",
    description: "Classroom, virtual, and on-site training tailored to your team and industry.",
  },
  {
    title: "Business Registration Support",
    description: "Assistance with Pvt Ltd, LLP, OPC, Partnership, and GST registrations.",
  },
]

export default function MainContent() {
  return (
    <section aria-labelledby="about-mm-heading" className="bg-gray-50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="min-w-0 space-y-6">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-blue-700">Who We Are</p>
              <h2 id="about-mm-heading" className="text-3xl font-bold tracking-tight text-[#033097] sm:text-4xl">
                About MM Solutions
              </h2>
            </div>

            <div className="space-y-4 text-base leading-7 text-gray-600">
              <p>
                MM Solutions is a New Delhi-based consultancy offering ISO certification guidance, process
                implementation, training, and compliance support at competitive rates. With strong ties to experienced,
                independent certification bodies across India, we support micro, growing, and established organizations
                across manufacturing, IT, healthcare, food safety, and other sectors.
              </p>

              <p>
                Rather than focusing on a single standard, our consultants help you choose the management system that
                fits your business goals, prepare practical documentation, and stay ready for assessment—serving clients
                across India, the Middle East, and worldwide.
              </p>
            </div>

            <ul className="grid gap-3 pt-1 sm:grid-cols-2">
              {coreServices.map((service) => (
                <li
                  key={service.title}
                  className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                >
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#033097]">{service.title}</h3>
                    <p className="mt-1 text-sm leading-5 text-gray-600">{service.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                asChild
                className="rounded-full bg-gradient-to-r from-[#033097] to-blue-600 px-7 py-3 text-white shadow-lg transition-all duration-300 hover:from-blue-800 hover:to-blue-700 hover:shadow-xl"
              >
                <Link href="/about">
                  Learn More About Us
                  <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-[#033097]/30 px-6 py-3 text-[#033097] hover:bg-blue-50 hover:text-[#033097]"
              >
                <Link href="/about/why-mm-solutions">Why Choose Us</Link>
              </Button>
            </div>

            <div className="mt-8 rounded-xl border border-blue-200 bg-blue-50/80 p-6">
              <h3 className="text-xl font-bold text-[#033097]">IAF &amp; Non-IAF Certification Cost</h3>
              <p className="mt-2 text-sm leading-6 text-gray-700 sm:text-base">
                Certification costs depend on factors such as your chosen standard, accreditation type, organization
                size, scope, and independent certification body. We assist with both IAF-accredited certificates (for
                international recognition and compliance) and non-IAF options. Exact timelines and pricing are always
                confirmed in a written quote.
              </p>
            </div>
          </div>

          <div className="min-w-0 lg:sticky lg:top-24">
            <ContactForm isHomepage={true} />
          </div>
        </div>
      </div>
    </section>
  )
}
