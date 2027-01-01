import type { Metadata } from "next"
import AboutLayout from "@/components/about-layout"

export const metadata: Metadata = {
  title: "ISO 28000 Certification - MM Solutions",
  description: "Get ISO 28000 Supply Chain Security Management certification. Secure your supply chain operations.",
}

export default function ISO28000Page() {
  return (
    <AboutLayout
      title="ISO 28000 Certification"
      breadcrumb="ISO 28000 Certification"
      pageId="WP710"
      lastUpdated="07 Jun, 2025, 01:00PM"
      certificationType="ISO 28000"
    >
      <div className="max-w-[65ch]">
        <h3 className="text-2xl font-bold tracking-tight text-[#033097] mb-3">Overview</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ISO 28000:2022 specifies requirements for a Security Management System, including aspects critical to the
          supply chain. It helps organizations systematically identify, assess, and mitigate security threats such as
          theft, cargo tampering, piracy, smuggling, vandalism, unauthorized access, and operational disruptions.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          Revised in 2022 to align with the Annex SL high-level structure, the current edition integrates easily with
          ISO 9001, ISO 14001, and ISO 45001 and applies to both physical logistics operations and broader enterprise
          security governance.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Key Benefits</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>
            <strong className="font-semibold text-gray-900">Improved supply chain visibility and control:</strong> Consistent
            security oversight across warehouses, yards, transit routes, and third-party carriers.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Enhanced cargo and asset protection:</strong> Lower exposure to
            pilferage, tampering, counterfeit substitution, and loss during storage or transport.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Reduced operational disruptions:</strong> Structured contingency and
            incident-response plans speed up recovery when security events occur.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Smoother international trade compliance:</strong> Complements
            customs and authorized-operator supply-chain programs such as AEO and C-TPAT expectations.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Greater partner credibility:</strong> Reassures exporters, freight
            forwarders, insurers, and global buyers that security risks are actively managed.
          </li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Key Security Management Components</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li><strong className="font-semibold text-gray-900">Context &amp; Scope:</strong> Mapping sites, routes, assets, and external stakeholders affected by security risks.</li>
          <li><strong className="font-semibold text-gray-900">Security Risk Assessment:</strong> Identifying threats, likelihood, consequences, and priority vulnerabilities across operations.</li>
          <li><strong className="font-semibold text-gray-900">Physical &amp; Access Controls:</strong> Perimeter protection, gate verification, CCTV, seal integrity, and visitor management.</li>
          <li><strong className="font-semibold text-gray-900">Personnel &amp; Information Security:</strong> Background checks, role-based access, training, and protection of shipping manifests and data.</li>
          <li><strong className="font-semibold text-gray-900">Business Partner Controls:</strong> Security screening and contractual expectations for transporters, brokers, and warehouse vendors.</li>
          <li><strong className="font-semibold text-gray-900">Emergency &amp; Incident Response:</strong> Reporting channels, escalation protocols, recovery drills, and post-incident reviews.</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Industries Applicable</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ISO 28000 applies to any organization operating within or supporting a supply chain — including freight
          forwarders, third-party logistics (3PL) providers, port and ICD operators, shipping lines, air-cargo
          handlers, warehousing companies, exporters, high-value manufacturers, pharmaceuticals, electronics, and
          oil-and-gas distributors.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Documentation Typically Required</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>Security policy and Security Management System scope</li>
          <li>Security risk assessment methodology, threat register, and risk treatment plan</li>
          <li>Access control, seal management, cargo screening, and dispatch SOPs</li>
          <li>Vendor and carrier security evaluation checklists and agreements</li>
          <li>Security incident logs, emergency response plans, and drill records</li>
          <li>Training records, internal audit reports, corrective actions, and management review minutes</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Certification &amp; Audit Process</h3>
        <ol className="list-decimal pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-500 marker:font-medium">
          <li><strong className="font-semibold text-gray-900">Gap &amp; Threat Review:</strong> Assessing current site security, transit controls, and partner oversight against ISO 28000:2022.</li>
          <li><strong className="font-semibold text-gray-900">System Design &amp; Risk Planning:</strong> Documenting policies, risk registers, incident procedures, and vendor requirements.</li>
          <li><strong className="font-semibold text-gray-900">Implementation &amp; Drills:</strong> Training staff, running security patrols and logs, testing incident response, and completing internal audits.</li>
          <li><strong className="font-semibold text-gray-900">Stage 1 &amp; Stage 2 Audits:</strong> Document readiness review followed by on-site verification of physical, procedural, and partner controls.</li>
          <li><strong className="font-semibold text-gray-900">Three-Year Cycle:</strong> Annual surveillance audits and a recertification audit in year three to maintain validity.</li>
        </ol>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Common Questions</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Does ISO 28000 cover both physical and cyber threats?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yes. It takes a broad risk-based view covering physical cargo and premises security as well as
              operational disruptions and sensitive logistics information, and it pairs cleanly with ISO/IEC 27001 where
              deep IT security controls are required.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Can a single warehouse or regional transporter certify?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yes. Scope can be limited to a specific facility, distribution center, or transport division as long as
              interfaces with upstream and downstream partners are clearly controlled.
            </p>
          </div>
        </div>
      </div>
    </AboutLayout>
  )
}
