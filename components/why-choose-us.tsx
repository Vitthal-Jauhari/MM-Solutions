import Link from "next/link"
import { ArrowRight, Compass, FileCheck2, Scale, Users } from "lucide-react"

const reasons = [
  {
    icon: Users,
    title: "Experienced Consultants",
    description:
      "Work with professionals bringing 7+ years of hands-on experience across ISO standards and diverse industries.",
  },
  {
    icon: Compass,
    title: "End-to-End Guidance",
    description:
      "From selecting the right standard and preparing documentation to internal audits, training, and audit readiness.",
  },
  {
    icon: Scale,
    title: "Transparent & Impartial",
    description:
      "Clear scope, honest timelines, and objective processes—with certificates issued by independent certification bodies.",
  },
  {
    icon: FileCheck2,
    title: "Tailored IAF & Non-IAF Options",
    description:
      "Practical recommendations aligned to your market, client requirements, company size, and compliance budget.",
  },
]

const aboutLinks = [
  { label: "Corporate Profile", href: "/about/corporate-profile" },
  { label: "Accreditations", href: "/about/accreditations" },
  { label: "Company Policy", href: "/about/policy" },
  { label: "Training Programs", href: "/about/training" },
  { label: "Certifications Methodology", href: "/about/certifications-methodology" },
]

export default function WhyChooseUs() {
  return (
    <section aria-labelledby="why-choose-heading" className="bg-gray-50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-blue-700">Why MM Solutions</p>
          <h2 id="why-choose-heading" className="text-3xl font-bold tracking-tight text-[#033097] sm:text-4xl">
            Why Businesses Choose MM Solutions
          </h2>
          <p className="mt-4 text-base leading-7 text-gray-600">
            We focus on making international management system standards practical, clear, and valuable for your
            day-to-day operations.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#033097]">
                <Icon aria-hidden="true" className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-[#033097]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">{description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {aboutLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-[#033097] hover:text-[#033097] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#033097]"
            >
              <span>{item.label}</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
