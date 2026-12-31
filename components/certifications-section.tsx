import Link from "next/link"
import {
  ArrowRight,
  Award,
  FlaskConical,
  HardHat,
  Leaf,
  Lock,
  Scale,
  Server,
  ShieldCheck,
  Sparkles,
  Truck,
  Utensils,
  Zap,
} from "lucide-react"

const isoCertifications = [
  {
    code: "ISO 9001:2015",
    name: "Quality Management",
    description: "Build consistent quality processes and stronger customer satisfaction.",
    href: "/iso-certificates/iso-9001",
    icon: Award,
  },
  {
    code: "ISO 14001:2015",
    name: "Environmental Management",
    description: "Reduce environmental impact and strengthen regulatory compliance.",
    href: "/iso-certificates/iso-14001",
    icon: Leaf,
  },
  {
    code: "ISO 45001:2018",
    name: "Occupational Health & Safety",
    description: "Create safer workplaces and reduce operational health risks.",
    href: "/iso-certificates/iso-45001",
    icon: HardHat,
  },
  {
    code: "ISO 22000:2018",
    name: "Food Safety Management",
    description: "Control food safety hazards across your supply and production chain.",
    href: "/iso-certificates/iso-22000",
    icon: Utensils,
  },
  {
    code: "ISO 27001",
    name: "Information Security",
    description: "Protect sensitive data, assets, and digital business operations.",
    href: "/iso-certificates/iso-27001",
    icon: Lock,
  },
  {
    code: "ISO 20000",
    name: "IT Service Management",
    description: "Deliver reliable, standardized, and accountable IT services.",
    href: "/iso-certificates/iso-20000",
    icon: Server,
  },
  {
    code: "ISO 50001",
    name: "Energy Management",
    description: "Improve energy efficiency and lower long-term operating costs.",
    href: "/iso-certificates/iso-50001",
    icon: Zap,
  },
  {
    code: "ISO 28000",
    name: "Supply Chain Security",
    description: "Manage security risks across logistics, sourcing, and distribution.",
    href: "/iso-certificates/iso-28000",
    icon: Truck,
  },
  {
    code: "ISO 31000",
    name: "Risk Management",
    description: "Establish practical guidelines to identify and manage business risk.",
    href: "/iso-certificates/iso-31000",
    icon: ShieldCheck,
  },
]

const otherCertifications = [
  {
    name: "HACCP",
    subtitle: "Hazard Analysis & Food Safety",
    href: "/other-certificates/haccp",
    icon: Utensils,
  },
  {
    name: "GMP",
    subtitle: "Good Manufacturing Practice",
    href: "/other-certificates/gmp",
    icon: Sparkles,
  },
  {
    name: "GLP",
    subtitle: "Good Laboratory Practice",
    href: "/other-certificates/glp",
    icon: FlaskConical,
  },
  {
    name: "SA 8000",
    subtitle: "Social Accountability",
    href: "/other-certificates/sa-8000",
    icon: Scale,
  },
]

export default function CertificationsSection() {
  return (
    <section id="certifications" aria-labelledby="certifications-heading" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-blue-700">Our Portfolio</p>
          <h2 id="certifications-heading" className="text-3xl font-bold tracking-tight text-[#033097] sm:text-4xl">
            ISO &amp; Compliance Certifications We Support
          </h2>
          <p className="mt-4 text-base leading-7 text-gray-600">
            Explore dedicated guides for each standard we support—from ISO 9001 quality management to information
            security, safety, energy, and food safety compliance.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {isoCertifications.map(({ code, name, description, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex h-full flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#033097]/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#033097]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#033097] transition-colors group-hover:bg-[#033097] group-hover:text-white">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">{code}</span>
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#033097]">{name}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-gray-600">{description}</p>

              <span className="mt-5 inline-flex items-center text-sm font-semibold text-blue-700 group-hover:text-[#033097]">
                Learn more
                <ArrowRight aria-hidden="true" className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <div id="other-certifications" className="mt-14 border-t border-gray-200 pt-12">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-2xl font-bold text-[#033097]">Other Compliance Certifications</h3>
              <p className="mt-1 text-sm text-gray-600 sm:text-base">
                Sector-specific compliance frameworks for food, manufacturing, laboratory, and workplace standards.
              </p>
            </div>
            <Link
              href="/enquire"
              className="inline-flex shrink-0 items-center text-sm font-semibold text-[#033097] hover:underline"
            >
              Not sure which fits? Ask us
              <ArrowRight aria-hidden="true" className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherCertifications.map(({ name, subtitle, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex items-center gap-3.5 rounded-xl border border-gray-200 bg-gray-50 p-4 transition hover:border-[#033097]/40 hover:bg-blue-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#033097]"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#033097] shadow-sm">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-[#033097]">{name}</span>
                  <span className="block text-xs text-gray-600">{subtitle}</span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-gray-400 transition-transform group-hover:translate-x-1 group-hover:text-[#033097]"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
