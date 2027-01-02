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
                MM Solutions is a New Delhi-based consultancy specializing in CMMI V3.0 appraisal readiness alongside
                ISO certification guidance, process implementation, training, and compliance support at competitive
                rates. Supporting organizations across India, the Middle East, and worldwide, we work with IT,
                software, engineering, manufacturing, healthcare, and food safety businesses.
              </p>

              <p className="text-gray-600 leading-relaxed mb-6">
                We assist organizations with gap analysis, documentation, and readiness for{" "}
                <Link href="/cmmi" className="text-[#033097] hover:underline">
                  CMMI V3.0
                </Link>{" "}
                (
                <Link href="/cmmi/level-3" className="text-[#033097] hover:underline">
                  Level 3
                </Link>
                ,{" "}
                <Link href="/cmmi/level-5" className="text-[#033097] hover:underline">
                  Level 5
                </Link>
                ,{" "}
                <Link href="/cmmi/development" className="text-[#033097] hover:underline">
                  DEV
                </Link>
                , and{" "}
                <Link href="/cmmi/services" className="text-[#033097] hover:underline">
                  SVC
                </Link>
                ), as well as ISO 9001, ISO 14001, ISO 45001, ISO 22000, ISO 27001, HACCP, GMP, GLP, and SA 8000,
                along with training and company registration services (Pvt Ltd, LLP, OPC, Partnership, and GST).
              </p>
            </div>

            <Button
              asChild
              className="bg-gradient-to-r from-[#033097] to-blue-600 hover:from-blue-800 hover:to-blue-700 text-white px-8 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <Link href="/contact">Contact Now →</Link>
            </Button>

            <div className="mt-10 space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-[#033097] mb-3">What We Help With</h3>
                <ul className="list-disc pl-5 space-y-2.5 text-gray-600 leading-relaxed marker:text-[#033097]">
                  <li>
                    <strong className="font-semibold text-gray-800">CMMI V3.0 Level 3 &amp; Level 5:</strong> Gap
                    analysis, process definition, metrics, and mock appraisal reviews aligned with how your teams
                    deliver.
                  </li>
                  <li>
                    <strong className="font-semibold text-gray-800">Development &amp; Services Domains:</strong>{" "}
                    Support for software and product teams (CMMI-DEV), managed IT and BPO/KPO operations (CMMI-SVC),
                    and multi-domain V3.0 scopes.
                  </li>
                  <li>
                    <strong className="font-semibold text-gray-800">ISO &amp; Compliance Systems:</strong>{" "}
                    Documentation, implementation, and audit readiness for ISO 9001, 27001, 20000, 14001, 45001,
                    22000, HACCP, and SA 8000.
                  </li>
                  <li>
                    <strong className="font-semibold text-gray-800">Training &amp; Registration Support:</strong>{" "}
                    Team awareness and internal-auditor training alongside Pvt Ltd, LLP, OPC, Partnership, and GST
                    registration.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#033097] mb-3">CMMI Appraisal &amp; ISO Cost</h3>
                <p className="text-gray-600 leading-relaxed">
                  Various factors decide the cost, such as scope, team size, number of projects or sites, target
                  level, accreditation, and standard. For CMMI, engagements cover readiness consulting and formal
                  Benchmark Appraisals (Level 3 or Level 5) with authorized Lead Appraisers — Evaluation appraisals are
                  also available for internal diagnostics. For ISO, we support both IAF (International Accreditation
                  Forum) and Non-IAF certificates through independent certification bodies.
                </p>
              </div>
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
