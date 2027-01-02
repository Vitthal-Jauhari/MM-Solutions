import type { Metadata } from "next"
import Link from "next/link"
import AboutLayout from "@/components/about-layout"

export const metadata: Metadata = {
  title: "CMMI V3.0 Consultants & Appraisal India | MM Solutions",
  description:
    "Comprehensive CMMI V3.0 consulting, gap analysis, and appraisal readiness for Maturity Levels 1–5 across Development, Services, and all eight V3.0 domains.",
  openGraph: {
    title: "CMMI V3.0 Consultants & Appraisal India | MM Solutions",
    description:
      "Comprehensive CMMI V3.0 consulting, gap analysis, and appraisal readiness for Maturity Levels 1–5 across Development, Services, and all eight V3.0 domains.",
    url: "/cmmi",
    siteName: "MM Solutions",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "CMMI V3.0 Consultants & Appraisal India | MM Solutions",
    description:
      "Comprehensive CMMI V3.0 consulting, gap analysis, and appraisal readiness for Maturity Levels 1–5 across Development, Services, and all eight V3.0 domains.",
  },
}

const maturityLevels = [
  {
    level: "Level 1 — Initial",
    summary: "Processes are unpredictable, reactive, and poorly controlled. Delivery depends heavily on individual heroics.",
  },
  {
    level: "Level 2 — Managed",
    summary: "Projects are planned, performed, measured, and controlled at the individual project or team level.",
  },
  {
    level: "Level 3 — Defined",
    summary:
      "Processes are standardized across the organization, proactive, and tailored from a shared set of organizational assets.",
  },
  {
    level: "Level 4 — Quantitatively Managed",
    summary:
      "Performance is measured and managed using statistical and quantitative techniques aligned with business objectives.",
  },
  {
    level: "Level 5 — Optimizing",
    summary:
      "The organization continually improves performance through data-driven innovation, causal analysis, and agile adaptation.",
  },
]

const domains = [
  {
    code: "DEV",
    name: "Development",
    href: "/cmmi/development",
    summary: "Building and maintaining software, products, and engineered systems reliably.",
  },
  {
    code: "SVC",
    name: "Services",
    href: "/cmmi/services",
    summary: "Delivering, managing, and improving IT, managed, and business services.",
  },
  {
    code: "SPM",
    name: "Suppliers",
    summary: "Evaluating, selecting, and overseeing external vendors, subcontractors, and partners.",
  },
  {
    code: "SEC",
    name: "Security",
    summary: "Identifying security risks and building resilient protection across delivery and assets.",
  },
  {
    code: "SAF",
    name: "Safety",
    summary: "Integrating safety engineering and hazard control for safety-critical environments.",
  },
  {
    code: "DATA",
    name: "Data",
    summary: "Governing data quality, architecture, and lifecycle practices to support decisions.",
  },
  {
    code: "PPL",
    name: "People",
    summary: "Aligning workforce capability, training, and team empowerment with business goals.",
  },
  {
    code: "VRT",
    name: "Virtual",
    summary: "Enabling consistent collaboration, governance, and delivery for remote and hybrid teams.",
  },
]

export default function CmmiOverviewPage() {
  return (
    <AboutLayout
      title="CMMI V3.0 Consulting"
      breadcrumb="CMMI V3.0 Overview"
      certificationType="CMMI V3.0"
    >
      <div className="max-w-[65ch]">
        <h3 className="text-2xl font-bold tracking-tight text-[#033097] mb-3">Overview</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Capability Maturity Model Integration (CMMI) is a globally recognized performance improvement and
          benchmarking framework stewarded by ISACA (CMMI Institute). It helps software, IT/ITES, engineering, and
          service organizations build repeatable, measurable processes that improve delivery predictability, quality,
          and customer confidence.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          While buyers often search for &ldquo;CMMI certification,&rdquo; organizations formally earn a{" "}
          <strong className="font-semibold text-gray-900">Maturity Level Rating</strong> (or Capability Level Rating)
          through an official <strong className="font-semibold text-gray-900">Benchmark Appraisal</strong> led by an
          ISACA-authorized Lead Appraiser. As CMMI consultants in India, MM Solutions provides hands-on consulting,
          gap analysis, process design, and readiness support — coordinating formal appraisals with independent
          authorized Lead Appraisers.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">
          CMMI V3.0 Maturity Levels (1 to 5)
        </h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Under the staged maturity view, organizations progress cumulatively from ad-hoc execution to continuous,
          quantitative optimization across an entire organizational unit:
        </p>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          {maturityLevels.map((item) => (
            <li key={item.level}>
              <strong className="font-semibold text-gray-900">{item.level}:</strong> {item.summary}
            </li>
          ))}
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          Organizations can also target <strong className="font-semibold text-gray-900">Capability Levels (0–3)</strong>{" "}
          when focusing incrementally on specific practice areas rather than a full organizational maturity rating.
        </p>

        <div className="my-6 grid sm:grid-cols-2 gap-4 not-prose">
          <Link
            href="/cmmi/level-3"
            className="rounded-lg border border-blue-200 bg-blue-50/60 p-5 transition-colors hover:border-[#033097] hover:bg-blue-50"
          >
            <h4 className="font-semibold text-[#033097] mb-1">CMMI Level 3 — Defined</h4>
            <p className="text-sm text-gray-700 leading-relaxed">
              The most widely requested benchmark for IT tenders, PSUs, and enterprise vendor qualification.
            </p>
          </Link>
          <Link
            href="/cmmi/level-5"
            className="rounded-lg border border-blue-200 bg-blue-50/60 p-5 transition-colors hover:border-[#033097] hover:bg-blue-50"
          >
            <h4 className="font-semibold text-[#033097] mb-1">CMMI Level 5 — Optimizing</h4>
            <p className="text-sm text-gray-700 leading-relaxed">
              Highest benchmark maturity level built on quantitative performance control and continuous innovation.
            </p>
          </Link>
        </div>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">
          The Eight CMMI V3.0 Domains
        </h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          CMMI V3.0 organizes best practices into eight modular domains so organizations can tailor scope to their
          actual delivery model — including newly added V3.0 domains for Data, People, and Virtual:
        </p>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          {domains.map((domain) => (
            <li key={domain.code}>
              <strong className="font-semibold text-gray-900">
                {domain.href ? (
                  <Link href={domain.href} className="text-[#033097] hover:underline">
                    {domain.name} ({domain.code})
                  </Link>
                ) : (
                  <>
                    {domain.name} ({domain.code})
                  </>
                )}
                :
              </strong>{" "}
              {domain.summary}
            </li>
          ))}
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">
          CMMI Appraisal Types
        </h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>
            <strong className="font-semibold text-gray-900">Evaluation Appraisal:</strong> A flexible, lower-overhead
            internal or diagnostic review to identify strengths and gaps without issuing a public benchmark rating.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Benchmark Appraisal:</strong> The formal appraisal led by
            an ISACA-authorized Lead Appraiser that evaluates objective evidence and staff interviews to award an
            official Maturity Level Rating valid for 3 years.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Sustainment Appraisal:</strong> Focused follow-up checks
            that help organizations confirm practices remain embedded and performance gains stay intact after a
            Benchmark Appraisal.
          </li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">
          Who Benefits from CMMI?
        </h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          CMMI is especially valuable for software development companies, IT/ITES and BPO/KPO providers, managed
          service providers, telecom and FinTech firms, engineering and defense contractors, systems integrators, and
          vendors bidding on government, PSU, or international enterprise contracts.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">
          How MM Solutions Supports Your Journey
        </h3>
        <ol className="list-decimal pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-500 marker:font-medium">
          <li>
            <strong className="font-semibold text-gray-900">Scoping &amp; Readiness Briefing:</strong> Confirming
            target maturity level, organizational unit boundaries, project sampling, and V3.0 domain mix.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Gap Analysis:</strong> Benchmarking existing workflows,
            tools, templates, and records against CMMI V3.0 practice expectations.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Process Design &amp; Implementation:</strong> Defining
            lean, practical processes that integrate cleanly with Agile, Scrum, or DevSecOps delivery.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Team Coaching &amp; Mock Reviews:</strong> Preparing
            delivery teams, gathering objective evidence, and running pre-appraisal readiness checks.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Appraisal Coordination &amp; Sustainment:</strong>{" "}
            Coordinating scheduling with an independent ISACA-authorized Lead Appraiser and supporting post-appraisal
            improvement planning.
          </li>
        </ol>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">
          Common Questions
        </h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">
              What is the full form of CMMI?
            </h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              CMMI stands for <strong className="font-semibold text-gray-900">Capability Maturity Model Integration</strong>,
              a global process improvement and maturity benchmarking framework stewarded by ISACA (CMMI Institute).
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">
              How can I verify a CMMI certification?
            </h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Official Benchmark Appraisal results can be verified through ISACA&apos;s / CMMI Institute&apos;s{" "}
              <strong className="font-semibold text-gray-900">Published Appraisal Results System (PARS)</strong>{" "}
              directory. Only published ratings within their 3-year validity window appear in PARS; internal
              Evaluation Appraisals are not publicly listed.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">
              Is CMMI a certification like ISO 9001?
            </h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Not strictly — ISO issues certificates through accredited certification bodies, while CMMI awards an
              official Maturity Level Rating following a formal Benchmark Appraisal led by an ISACA-authorized Lead
              Appraiser. In everyday tender language, both are often referred to as &ldquo;certifications.&rdquo;
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">How long is a CMMI rating valid?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Official CMMI Benchmark Appraisal ratings are valid for 3 years from the appraisal acceptance date,
              after which organizations complete a re-appraisal to keep their rating active.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">
              Can CMMI be implemented alongside ISO 9001, ISO 27001, or ISO 20000?
            </h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yes. Many organizations align CMMI with{" "}
              <Link href="/iso-certificates/iso-9001" className="text-[#033097] font-medium hover:underline">
                ISO 9001
              </Link>
              ,{" "}
              <Link href="/iso-certificates/iso-27001" className="text-[#033097] font-medium hover:underline">
                ISO/IEC 27001
              </Link>
              , or{" "}
              <Link href="/iso-certificates/iso-20000" className="text-[#033097] font-medium hover:underline">
                ISO/IEC 20000-1
              </Link>{" "}
              to reuse governance, internal audits, risk registers, and management reviews without duplicating work.
            </p>
          </div>
        </div>
      </div>
    </AboutLayout>
  )
}
