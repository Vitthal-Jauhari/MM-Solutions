import Link from "next/link"
import { ArrowRight, Award, Building2, Globe, GraduationCap, MapPin, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

const highlights = [
  { label: "ISO Standards Supported", value: "9+" },
  { label: "Certification Options", value: "IAF & Non-IAF" },
  { label: "Industry Experience", value: "7+ Years" },
  { label: "Service Regions", value: "India & Global" },
]

const focusAreas = [
  {
    icon: Award,
    title: "ISO Certification Consultancy",
    description: "End-to-end support for ISO 9001, 14001, 45001, 22000, 27001, and more.",
    href: "#certifications",
  },
  {
    icon: ShieldCheck,
    title: "Compliance Standards",
    description: "Guidance for HACCP, GMP, GLP, and SA 8000 compliance frameworks.",
    href: "#other-certifications",
  },
  {
    icon: GraduationCap,
    title: "Training & Internal Audits",
    description: "Awareness, implementation, and auditor training in flexible formats.",
    href: "/about/training",
  },
  {
    icon: Building2,
    title: "Business Registrations",
    description: "Support with Pvt Ltd, LLP, OPC, Partnership, and GST registrations.",
    href: "/about",
  },
]

export default function HeroSection() {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="relative overflow-hidden bg-gradient-to-br from-[#022066] via-[#033097] to-blue-700 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(96,165,250,0.28),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.16),transparent_42%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-medium text-blue-50 backdrop-blur-sm">
              <MapPin aria-hidden="true" className="h-4 w-4 text-emerald-300" />
              <span>New Delhi, India • Certification &amp; Compliance Consultancy</span>
            </div>

            <h1 id="home-hero-title" className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              MM Solutions
              <span className="mt-3 block text-2xl font-semibold leading-snug text-blue-100 sm:text-3xl">
                ISO Certification &amp; Compliance Consultancy
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-blue-100 sm:text-lg sm:leading-8">
              We help businesses across India, the Middle East, and worldwide navigate management system certification,
              documentation, implementation, and training—coordinating with independent certification bodies every step
              of the way.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-full bg-white px-7 text-base font-semibold text-[#033097] shadow-lg transition hover:bg-blue-50 hover:text-[#033097]"
              >
                <Link href="/enquire">
                  Get a Free Quote
                  <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-white/40 bg-white/5 px-7 text-base font-semibold text-white hover:bg-white/15 hover:text-white"
              >
                <Link href="/about">About MM Solutions</Link>
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-md sm:p-6">
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-blue-100">
              <Globe aria-hidden="true" className="h-4 w-4 text-emerald-300" />
              <span>What We Help You With</span>
            </div>
            <div className="grid gap-3">
              {focusAreas.map(({ icon: Icon, title, description, href }) => (
                <Link
                  key={title}
                  href={href}
                  className="group flex items-start gap-3.5 rounded-xl border border-white/15 bg-white/10 p-3.5 transition hover:border-white/35 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/15 text-emerald-300">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2 text-sm font-semibold text-white sm:text-base">
                      {title}
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-blue-200 transition-transform group-hover:translate-x-1"
                      />
                    </span>
                    <span className="mt-0.5 block text-sm leading-5 text-blue-100">{description}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-4 border-t border-white/20 pt-8 sm:gap-6 lg:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.label}>
              <dt className="text-xs font-medium uppercase tracking-[0.08em] text-blue-200">{item.label}</dt>
              <dd className="mt-1 text-xl font-bold text-white sm:text-2xl">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
