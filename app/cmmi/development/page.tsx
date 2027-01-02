import type { Metadata } from "next"
import Link from "next/link"
import AboutLayout from "@/components/about-layout"

export const metadata: Metadata = {
  title: "CMMI-DEV Software Engineering Consulting | MM Solutions",
  description:
    "CMMI V3.0 Development (DEV) consulting for software, product, and systems engineering teams. Compatible with Agile, Scrum, and DevSecOps workflows.",
  openGraph: {
    title: "CMMI-DEV Software Engineering Consulting | MM Solutions",
    description:
      "CMMI V3.0 Development (DEV) consulting for software, product, and systems engineering teams. Compatible with Agile, Scrum, and DevSecOps workflows.",
    url: "/cmmi/development",
    siteName: "MM Solutions",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "CMMI-DEV Software Engineering Consulting | MM Solutions",
    description:
      "CMMI V3.0 Development (DEV) consulting for software, product, and systems engineering teams. Compatible with Agile, Scrum, and DevSecOps workflows.",
  },
}

export default function CmmiDevelopmentPage() {
  return (
    <AboutLayout
      title="CMMI for Development (DEV)"
      breadcrumb="CMMI-DEV"
      certificationType="CMMI-DEV"
    >
      <div className="max-w-[65ch]">
        <h3 className="text-2xl font-bold tracking-tight text-[#033097] mb-3">
          Overview of CMMI-DEV (V3.0)
        </h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          The <strong className="font-semibold text-gray-900">Development (DEV)</strong> domain of CMMI V3.0 is
          purpose-built for organizations that design, build, test, and maintain software products, custom
          applications, embedded systems, or integrated hardware-software solutions.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          It provides a practical blueprint for improving schedule predictability, engineering quality, defect
          prevention, and stakeholder satisfaction — and can be pursued toward{" "}
          <Link href="/cmmi/level-3" className="text-[#033097] font-medium hover:underline">
            Level 3 (Defined)
          </Link>
          ,{" "}
          <Link href="/cmmi/level-5" className="text-[#033097] font-medium hover:underline">
            Level 5 (Optimizing)
          </Link>
          , or targeted Capability Levels.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">
          Core Engineering &amp; Delivery Focus Areas
        </h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>
            <strong className="font-semibold text-gray-900">Requirements Development &amp; Management:</strong>{" "}
            Eliciting clear functional and non-functional requirements, managing changes, and maintaining end-to-end
            traceability.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Technical Solution &amp; Architecture:</strong> Designing,
            evaluating alternatives, and implementing maintainable solutions aligned with product needs.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Product Integration:</strong> Assembling components
            reliably with clean interface definitions, build pipelines, and release readiness checks.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Verification &amp; Validation:</strong> Catching defects
            early through peer reviews, code reviews, automated testing, and customer acceptance validation.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Planning, Estimation &amp; Tracking:</strong> Realistic
            effort/schedule estimation, milestone monitoring, risk control, and configuration management.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Quality Assurance &amp; Process Governance:</strong>{" "}
            Objective compliance checks, measurement dashboards, and lessons learned fed back into future releases.
          </li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">
          Working Cleanly with Agile, Scrum &amp; DevSecOps
        </h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          A common misconception is that CMMI forces heavy waterfall documentation. CMMI V3.0 focuses on{" "}
          <em>what</em> outcomes matter, not <em>which</em> ceremony you use. Product backlogs, sprint planning,
          pull-request reviews, CI/CD pipelines, automated test suites, retrospectives, and burndown metrics often
          provide strong natural evidence when aligned thoughtfully — avoiding parallel &ldquo;audit spreadsheets.&rdquo;
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">
          Ideal Industries &amp; Teams
        </h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          CMMI-DEV fits software product companies, SaaS startups scaling into enterprise sales, custom web/mobile
          development agencies, ERP/digital-transformation integrators, embedded systems and automotive/aerospace
          engineering firms, FinTech platforms, and IT delivery centers.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">
          Combining CMMI-DEV with ISO Standards
        </h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Many development organizations run CMMI-DEV alongside{" "}
          <Link href="/iso-certificates/iso-9001" className="text-[#033097] font-medium hover:underline">
            ISO 9001
          </Link>{" "}
          for overall quality management and{" "}
          <Link href="/iso-certificates/iso-27001" className="text-[#033097] font-medium hover:underline">
            ISO/IEC 27001
          </Link>{" "}
          for information security controls. In CMMI V3.0, you can also extend the same appraisal scope to include
          Security (SEC), Suppliers (SPM), Data (DATA), or{" "}
          <Link href="/cmmi/services" className="text-[#033097] font-medium hover:underline">
            Services (SVC)
          </Link>
          .
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">
          Common Questions
        </h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">
              Can a small Agile engineering team adopt CMMI-DEV?
            </h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yes. Practices are scaled to team size and delivery risk — small engineering teams can meet CMMI-DEV
              expectations using lightweight workflows already inside Jira, GitHub/GitLab, Azure DevOps, and CI/CD
              tooling.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">
              Does MM Solutions conduct the official Benchmark Appraisal?
            </h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              MM Solutions leads your consulting, gap analysis, implementation, and mock appraisal readiness, and
              coordinates the formal Benchmark Appraisal with an independent ISACA-authorized Lead Appraiser.
            </p>
          </div>
        </div>
      </div>
    </AboutLayout>
  )
}
