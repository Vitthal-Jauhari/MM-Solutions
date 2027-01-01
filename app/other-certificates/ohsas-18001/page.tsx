import type { Metadata } from "next"
import AboutLayout from "@/components/about-layout"

export const metadata: Metadata = {
  title: "OHSAS 18001 Certification - MM Solutions",
  description:
    "Get OHSAS 18001 Occupational Health and Safety certification. Foundation for workplace safety management.",
}

export default function OHSAS18001Page() {
  return (
    <AboutLayout
      title="OHSAS 18001 Certification"
      breadcrumb="OHSAS 18001 Certification"
      pageId="WP714"
      lastUpdated="07 Jun, 2025, 02:15PM"
      certificationType="OHSAS 18001"
    >
      <div className="max-w-[65ch]">
        <h3 className="text-2xl font-bold tracking-tight text-[#033097] mb-3">Overview</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          OHSAS 18001:2007 was the widely used British Standard specification for Occupational Health and Safety
          Management Systems for more than a decade. It was officially withdrawn in March 2021 and replaced by
          ISO 45001:2018 as the current international benchmark for workplace health and safety.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          Many older client tenders, legacy vendor questionnaires, and existing internal safety manuals still reference
          OHSAS 18001. Understanding its structure makes it straightforward to maintain continuity while migrating an
          existing safety system to ISO 45001:2018.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Key Elements of the Legacy OHSAS 18001 Framework</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>OH&amp;S policy establishing commitment to injury prevention and legal compliance</li>
          <li>Hazard identification, risk assessment, and determining controls (HIRA)</li>
          <li>Identification and tracking of applicable legal and other safety requirements</li>
          <li>Safety objectives, targets, and management improvement programs</li>
          <li>Implementation, roles, training, communication, and operational controls</li>
          <li>Performance checking, incident investigation, corrective action, and internal audits</li>
          <li>Periodic management review to verify continuing suitability and effectiveness</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">What Changed When Moving to ISO 45001:2018?</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>
            <strong className="font-semibold text-gray-900">Aligned Annex SL Structure:</strong> ISO 45001 shares the exact same
            ten-clause structure as ISO 9001:2015 and ISO 14001:2015, simplifying integrated audits.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Stronger Leadership Accountability:</strong> Safety responsibility
            sits explicitly with top management rather than being delegated solely to a safety officer.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Worker Consultation &amp; Participation:</strong> Non-managerial
            workers must actively contribute to hazard identification, controls, and policy decisions.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Organizational Context &amp; Opportunities:</strong> Evaluates both
            internal/external context and opportunities to improve OH&amp;S performance alongside risk.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Procurement &amp; Contractor Focus:</strong> Stronger controls over
            outsourced activities, temporary labor, and on-site contractors.
          </li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Migration Roadmap: OHSAS 18001 to ISO 45001</h3>
        <ol className="list-decimal pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-500 marker:font-medium">
          <li><strong className="font-semibold text-gray-900">Gap Analysis:</strong> Mapping your legacy OHSAS 18001 manual and records against ISO 45001:2018 clauses.</li>
          <li><strong className="font-semibold text-gray-900">Update Context &amp; Leadership:</strong> Defining interested parties, worker participation channels, and revised OH&amp;S policy commitments.</li>
          <li><strong className="font-semibold text-gray-900">Refresh Risk &amp; Contractor Controls:</strong> Expanding HIRA to include OH&amp;S opportunities, outsourced work, and procurement safety criteria.</li>
          <li><strong className="font-semibold text-gray-900">Train, Audit &amp; Review:</strong> Briefing teams on updated requirements, running an ISO 45001 internal audit, and completing management review.</li>
          <li><strong className="font-semibold text-gray-900">ISO 45001 Certification Audit:</strong> Completing Stage 1 and Stage 2 verification with an independent certification body.</li>
        </ol>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Common Questions</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Can a company still get a new accredited OHSAS 18001 certificate?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              No. Because OHSAS 18001 was withdrawn in 2021, accredited certification bodies now issue ISO 45001:2018
              instead. If a tender still mentions OHSAS 18001, buyers generally accept ISO 45001:2018 as its direct
              replacement.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Can we reuse our existing OHSAS 18001 procedures and HIRA?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yes. Much of the operational foundation — safe work instructions, PPE logs, permits-to-work, emergency
              drills, and hazard registers — transfers directly with targeted updates to satisfy the newer ISO 45001
              clauses.
            </p>
          </div>
        </div>
      </div>
    </AboutLayout>
  )
}
