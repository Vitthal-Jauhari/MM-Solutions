import type { Metadata } from "next"
import AboutLayout from "@/components/about-layout"

export const metadata: Metadata = {
  title: "GLP Certification - MM Solutions",
  description:
    "Get GLP (Good Laboratory Practice) certification. Ensure quality and reliability in laboratory studies.",
}

export default function GLPPage() {
  return (
    <AboutLayout
      title="GLP Certification"
      breadcrumb="GLP Certification"
      pageId="WP713"
      lastUpdated="07 Jun, 2025, 02:00PM"
      certificationType="GLP"
    >
      <div className="max-w-[65ch]">
        <h3 className="text-2xl font-bold tracking-tight text-[#033097] mb-3">Overview</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Good Laboratory Practice (GLP) is a quality system concerned with the organizational process and conditions
          under which non-clinical health and environmental safety studies are planned, performed, monitored,
          recorded, archived, and reported. Its core goal is ensuring that study data submitted to regulators is
          accurate, traceable, reproducible, and trustworthy.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          Internationally harmonized through the OECD Principles of Good Laboratory Practice, GLP helps prevent data
          integrity lapses, poorly documented experiments, and repeated animal or laboratory testing across
          regulatory jurisdictions.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Key Benefits</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>
            <strong className="font-semibold text-gray-900">Accurate and reproducible study data:</strong> Rigorous controls keep
            raw data attributable, legible, contemporaneous, original, and traceable.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Standardized laboratory operations:</strong> Clear protocols and SOPs
            eliminate ambiguity across study directors, technicians, and QA personnel.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Stronger regulatory acceptance:</strong> Builds credibility when
            submitting non-clinical safety dossiers for pharmaceuticals, agrochemicals, industrial chemicals, or
            medical products.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Reduced risk of rejected studies:</strong> Prevents costly study
            repeats caused by missing calibration records, undocumented deviations, or archive gaps.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Higher sponsor and client trust:</strong> Reassures pharmaceutical
            companies, researchers, and global partners outsourcing safety testing.
          </li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Core GLP Principles</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li><strong className="font-semibold text-gray-900">Organization &amp; Personnel:</strong> Clear separation of roles across test facility management, Study Directors, Principal Investigators, and technical staff.</li>
          <li><strong className="font-semibold text-gray-900">Quality Assurance (QA) Programme:</strong> Independent QA personnel who inspect facilities, study phases, and final reports without executing the study itself.</li>
          <li><strong className="font-semibold text-gray-900">Facilities, Apparatus &amp; Reagents:</strong> Suitable lab layouts, environmental controls, validated software, calibrated instruments, and labeled reagents with expiry tracking.</li>
          <li><strong className="font-semibold text-gray-900">Test &amp; Reference Items:</strong> Strict receipt, characterization, storage, stability, and distribution logs to prevent mix-ups or contamination.</li>
          <li><strong className="font-semibold text-gray-900">Standard Operating Procedures (SOPs):</strong> Approved, version-controlled instructions covering routine lab activities and equipment care.</li>
          <li><strong className="font-semibold text-gray-900">Study Plan, Conduct &amp; Reporting:</strong> Written study plans before work begins, controlled amendments/deviations, and final reports reconciled directly to raw data.</li>
          <li><strong className="font-semibold text-gray-900">Storage &amp; Archives:</strong> Secure, indexed retention of raw data, specimens, protocols, QA records, and final reports.</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Industries Applicable</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          GLP applies to contract research organizations (CROs), pharmaceutical and biotechnology R&amp;D labs,
          toxicology and environmental safety testing facilities, agrochemical and pesticide research centers,
          veterinary drug labs, cosmetic safety labs, and industrial chemical testing facilities conducting non-clinical
          regulatory studies.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Readiness &amp; Implementation Steps</h3>
        <ol className="list-decimal pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-500 marker:font-medium">
          <li><strong className="font-semibold text-gray-900">Gap Assessment:</strong> Comparing lab facilities, data handling, QA independence, and SOPs against GLP principles.</li>
          <li><strong className="font-semibold text-gray-900">SOP &amp; QA System Design:</strong> Establishing master schedules, role descriptions, equipment logs, data-integrity controls, and QA inspection checklists.</li>
          <li><strong className="font-semibold text-gray-900">Training &amp; Archive Setup:</strong> Training personnel on good documentation practices and commissioning controlled archives for records and specimens.</li>
          <li><strong className="font-semibold text-gray-900">Mock Audits &amp; Compliance Review:</strong> Running trial study inspections and closing findings before formal external or regulatory assessment.</li>
          <li><strong className="font-semibold text-gray-900">Ongoing Monitoring:</strong> Routine QA audits, calibration schedules, and periodic facility reassessments to sustain compliance.</li>
        </ol>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Common Questions</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">How is GLP different from ISO/IEC 17025?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              ISO/IEC 17025 verifies technical competence for routine testing and calibration labs. GLP specifically
              governs the planning, conduct, QA oversight, reporting, and archiving of non-clinical safety studies used
              for regulatory submissions.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">How is GLP different from GMP?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              GLP applies to non-clinical laboratory safety studies and research data integrity, whereas GMP governs
              full-scale manufacturing, packaging, and quality release of finished products such as medicines, food,
              or cosmetics.
            </p>
          </div>
        </div>
      </div>
    </AboutLayout>
  )
}
