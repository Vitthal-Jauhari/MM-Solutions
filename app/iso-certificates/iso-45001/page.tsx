import type { Metadata } from "next"
import AboutLayout from "@/components/about-layout"

export const metadata: Metadata = {
  title: "ISO 45001 Certification - MM Solutions",
  description: "Get ISO 45001 Occupational Health and Safety Management System certification. Ensure workplace safety.",
}

export default function ISO45001Page() {
  return (
    <AboutLayout
      title="ISO 45001 Certification"
      breadcrumb="ISO 45001 Certification"
      pageId="WP705"
      lastUpdated="07 Jun, 2025, 11:30AM"
      certificationType="ISO 45001"
    >
      <div className="max-w-[65ch]">
        <h3 className="text-2xl font-bold tracking-tight text-[#033097] mb-3">Overview</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ISO 45001:2018 is the international standard for Occupational Health and Safety (OH&amp;S) Management Systems.
          It provides a structured framework to prevent work-related injury and ill health, control workplace hazards,
          and build safer, healthier working conditions for employees, contractors, and visitors.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          Published in 2018 to replace the legacy OHSAS 18001 standard, ISO 45001 adopts the Annex SL high-level
          structure used by ISO 9001 and ISO 14001. It places stronger emphasis on active top-management leadership,
          worker consultation and participation, contractor safety, and proactive risk management.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Key Benefits</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>
            <strong className="font-semibold text-gray-900">Fewer workplace incidents and injuries:</strong> Systematic hazard
            identification and control reduces accidents, near-misses, and occupational illnesses.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Stronger worker engagement:</strong> Involving frontline employees in
            safety inspections and risk reviews builds a practical safety culture rather than top-down checklists.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Legal compliance assurance:</strong> Helps organizations stay current
            with applicable factory, construction, fire, electrical, and labor safety regulations.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Reduced downtime and claim costs:</strong> Fewer disruptions, lower
            compensation liabilities, and better positioning during insurance or client safety evaluations.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Tender and buyer eligibility:</strong> Many infrastructure, energy,
            manufacturing, and corporate contracts require ISO 45001 certification from contractors and suppliers.
          </li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Hierarchy of Hazard Controls</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          When addressing identified hazards, ISO 45001 guides teams to apply the most effective controls first:
        </p>
        <ol className="list-decimal pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-500 marker:font-medium">
          <li><strong className="font-semibold text-gray-900">Elimination:</strong> Removing the hazard altogether from the task or workplace.</li>
          <li><strong className="font-semibold text-gray-900">Substitution:</strong> Replacing hazardous materials, equipment, or processes with safer alternatives.</li>
          <li><strong className="font-semibold text-gray-900">Engineering Controls:</strong> Isolating people from risk through guarding, ventilation, interlocks, or automation.</li>
          <li><strong className="font-semibold text-gray-900">Administrative Controls:</strong> Safe work procedures, permit-to-work systems, signage, rotation, and training.</li>
          <li><strong className="font-semibold text-gray-900">Personal Protective Equipment (PPE):</strong> Issuing and monitoring proper PPE as the final layer of defense.</li>
        </ol>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Core Requirements &amp; Documentation</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>OH&amp;S policy, scope statement, and documented worker participation mechanisms</li>
          <li>Hazard Identification and Risk Assessment (HIRA) registers covering routine and non-routine work</li>
          <li>Legal and regulatory requirements register and periodic compliance evaluation records</li>
          <li>Permit-to-work procedures (hot work, confined space, height work, electrical lockout/tagout)</li>
          <li>Contractor, visitor, and procurement safety controls</li>
          <li>Emergency preparedness plans, fire/evacuation mock drill records, and first-aid logs</li>
          <li>Incident, near-miss, investigation, corrective action, training, and health-surveillance records</li>
          <li>Internal audit reports and management review meeting minutes</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Industries Applicable</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ISO 45001 applies to organizations of every size and risk profile, including construction and EPC firms,
          manufacturing and fabrication units, chemical and pharmaceutical plants, warehouses and logistics hubs,
          energy and utilities providers, hospitals, hotels, facility-management companies, and corporate offices.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Certification &amp; Implementation Process</h3>
        <ol className="list-decimal pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-500 marker:font-medium">
          <li><strong className="font-semibold text-gray-900">Gap Analysis &amp; Site Walkthrough:</strong> Reviewing existing safety conditions, legal compliance, and documents against ISO 45001:2018.</li>
          <li><strong className="font-semibold text-gray-900">HIRA &amp; System Setup:</strong> Developing the OH&amp;S policy, risk registers, safe operating procedures, and emergency plans with worker input.</li>
          <li><strong className="font-semibold text-gray-900">Training &amp; Drills:</strong> Conducting safety awareness sessions, emergency mock drills, incident logging, and internal audits.</li>
          <li><strong className="font-semibold text-gray-900">Stage 1 &amp; Stage 2 Audits:</strong> Document readiness review followed by on-site verification across work areas, contractors, and worker interviews.</li>
          <li><strong className="font-semibold text-gray-900">Three-Year Cycle:</strong> Maintaining certification via annual surveillance audits and recertification in year three.</li>
        </ol>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Common Questions</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Is OHSAS 18001 still valid?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              No. OHSAS 18001 was officially withdrawn in 2021 and replaced by ISO 45001:2018. Any organization looking
              for a current, internationally recognized workplace safety certificate should implement ISO 45001:2018.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Do low-risk offices ever pursue ISO 45001?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yes. While physical hazards differ from factories, offices still manage ergonomics, electrical and fire
              safety, emergency evacuation, commute/travel safety, and employee wellbeing — and often integrate ISO
              45001 with ISO 9001 and ISO 14001.
            </p>
          </div>
        </div>
      </div>
    </AboutLayout>
  )
}
