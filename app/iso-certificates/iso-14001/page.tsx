import type { Metadata } from "next"
import AboutLayout from "@/components/about-layout"

export const metadata: Metadata = {
  title: "ISO 14001 Certification - MM Solutions",
  description:
    "Get ISO 14001:2015 Environmental Management System certification. Protect environment and improve sustainability.",
}

export default function ISO14001Page() {
  return (
    <AboutLayout
      title="ISO 14001 Certification"
      breadcrumb="ISO 14001 Certification"
      pageId="WP702"
      lastUpdated="07 Jun, 2025, 10:45AM"
      certificationType="ISO 14001"
    >
      <div className="max-w-[65ch]">
        <h3 className="text-2xl font-bold tracking-tight text-[#033097] mb-3">ISO 14001:2015 Environmental Management System</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ISO 14001:2015 is the internationally recognized standard for Environmental Management Systems (EMS). It
          provides a practical framework to help organizations protect the environment, prevent pollution, manage waste
          and emissions responsibly, and improve overall environmental performance alongside business operations.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          Rather than dictating fixed emission limits or technical thresholds, ISO 14001 focuses on establishing a
          disciplined system that identifies the environmental aspects an organization can control or influence,
          ensures compliance with applicable environmental laws, and drives measurable improvement over time.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          Whether you operate a single service office, a mid-sized factory, or a multi-site manufacturing enterprise,
          the scope of ISO 14001 adapts to your activities, products, services, location, and local regulatory
          environment.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Core Elements of ISO 14001:2015</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Built on the same Annex SL high-level structure as ISO 9001 and ISO 45001, the standard organizes its
          requirements around the Plan-Do-Check-Act cycle:
        </p>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>
            <strong className="font-semibold text-gray-900">Context &amp; Life-Cycle Perspective:</strong> Evaluating internal and
            external environmental conditions, climate risks, and upstream/downstream impacts from raw material sourcing
            through end-of-life disposal.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Environmental Policy &amp; Leadership:</strong> Visible commitment from
            top management to pollution prevention, compliance obligations, and continual improvement.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Aspects, Impacts &amp; Compliance Obligations:</strong> Mapping activities
            such as energy use, water discharge, air emissions, chemical handling, and solid waste, then prioritizing
            those with significant environmental impact.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Operational Controls &amp; Emergency Preparedness:</strong> Procedures
            for storage, spill prevention, waste segregation, vendor control, and emergency response drills.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Monitoring, Internal Audit &amp; Management Review:</strong> Tracking
            environmental objectives, legal compliance evaluations, and audit outcomes so gaps are closed systematically.
          </li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Benefits of ISO 14001 Certification</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          A well-implemented environmental management system helps organizations control waste, emissions, water, and
          energy consumption while strengthening stakeholder trust:
        </p>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>
            <strong className="font-semibold text-gray-900">Stronger regulatory compliance:</strong> Systematic tracking of
            environmental laws, permits, and reporting duties lowers the risk of fines, notices, or shutdowns.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Lower operating and waste costs:</strong> Reducing raw material waste,
            water usage, energy loss, and hazardous disposal fees directly improves margins.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Improved corporate reputation:</strong> Credible third-party
            verification reassures customers, communities, regulators, and lenders concerned with ESG performance.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Better tender and supply-chain access:</strong> Many multinational
            buyers and public-sector contracts prefer or require suppliers with certified environmental systems.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Proactive risk management:</strong> Structured incident response plans
            reduce exposure to spills, fires, or environmental liability claims.
          </li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Industries &amp; Organizations That Benefit</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ISO 14001 applies to both manufacturing and service sectors, including chemicals and pharmaceuticals,
          automotive and engineering units, textiles and leather processing, construction and infrastructure, food and
          beverage plants, hospitals, hotels, waste-management providers, logistics hubs, and corporate offices pursuing
          sustainability targets.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Documentation Typically Reviewed</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>Environmental policy and EMS scope statement</li>
          <li>Register of environmental aspects, impacts, and significance criteria</li>
          <li>Legal and regulatory compliance register (e.g., pollution control consents and waste authorizations)</li>
          <li>Environmental objectives, targets, and action plans</li>
          <li>Operational control procedures for waste handling, storage, energy, and emissions</li>
          <li>Emergency preparedness and spill-response plans with drill records</li>
          <li>Monitoring data, internal audit reports, corrective actions, and management review minutes</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Certification &amp; Maintenance Cycle</h3>
        <ol className="list-decimal pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-500 marker:font-medium">
          <li><strong className="font-semibold text-gray-900">Baseline &amp; Gap Review:</strong> Assessing current environmental practices, permits, and documentation against ISO 14001:2015.</li>
          <li><strong className="font-semibold text-gray-900">System Setup &amp; Implementation:</strong> Developing the policy, aspects register, operational controls, and team awareness training.</li>
          <li><strong className="font-semibold text-gray-900">Internal Audit &amp; Compliance Evaluation:</strong> Verifying legal compliance and process effectiveness ahead of the external audit.</li>
          <li><strong className="font-semibold text-gray-900">Stage 1 &amp; Stage 2 Audits:</strong> Independent readiness review followed by on-site verification of actual practices and records.</li>
          <li><strong className="font-semibold text-gray-900">Three-Year Cycle:</strong> Maintaining certification via annual surveillance audits and a recertification audit before expiry.</li>
        </ol>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Common Questions</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Does ISO 14001 replace local pollution-control approvals?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              No. ISO 14001 requires you to identify and comply with all applicable local and national environmental
              laws, such as State Pollution Control Board consents and hazardous-waste rules, rather than replacing them.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Can office-based service businesses get ISO 14001 certified?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yes. Service firms manage meaningful environmental aspects too, including electricity use, e-waste,
              paper consumption, business travel, and vendor practices.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Can we integrate ISO 14001 with ISO 9001 and ISO 45001?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yes. Many organizations combine quality, environment, and health &amp; safety into a single Integrated
              Management System (IMS) because the clause structure, audits, and management reviews align closely.
            </p>
          </div>
        </div>
      </div>
    </AboutLayout>
  )
}
