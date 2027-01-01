import type { Metadata } from "next"
import AboutLayout from "@/components/about-layout"

export const metadata: Metadata = {
  title: "ISO 22000 Certification - MM Solutions",
  description: "Get ISO 22000 Food Safety Management System certification. Ensure food safety from farm to fork.",
}

export default function ISO22000Page() {
  return (
    <AboutLayout
      title="ISO 22000 Certification"
      breadcrumb="ISO 22000 Certification"
      pageId="WP703"
      lastUpdated="07 Jun, 2025, 11:00AM"
      certificationType="ISO 22000"
    >
      <div className="max-w-[65ch]">
        <h3 className="text-2xl font-bold tracking-tight text-[#033097] mb-3">Overview</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ISO 22000:2018 is the international standard defining requirements for a Food Safety Management System
          (FSMS) across every stage of the food chain — from farm to fork. Whether an organization grows, processes,
          packages, stores, transports, or serves food, ISO 22000 provides a consistent framework for controlling food
          safety hazards before products reach consumers.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          The standard combines four widely recognized pillars to maintain food safety throughout the supply chain:
        </p>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li><strong className="font-semibold text-gray-900">Interactive communication:</strong> Two-way information flow between suppliers, processors, regulators, customers, and staff so hazards are identified promptly at every link.</li>
          <li><strong className="font-semibold text-gray-900">System management:</strong> Running food safety as a structured management system aligned with the Annex SL clause structure used by ISO 9001.</li>
          <li><strong className="font-semibold text-gray-900">Prerequisite Programmes (PRPs) &amp; HACCP plans:</strong> Combining baseline hygiene conditions with hazard-specific operational controls (OPRPs and CCPs).</li>
          <li><strong className="font-semibold text-gray-900">Continual improvement:</strong> Reviewing monitoring data, audits, withdrawals, and validation results to keep the FSMS updated.</li>
        </ul>

        <p className="text-gray-700 leading-relaxed mb-4">
          Revised in 2018, ISO 22000 operates on a dual Plan-Do-Check-Act cycle: one cycle governs the overarching
          management system, while the inner cycle governs operational hazard control using HACCP principles. That
          makes it easier to move away from relying purely on end-product sampling and toward proactive prevention.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Key Benefits</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Process-Based System</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Clear roles, documented hygiene procedures, and defined escalation steps keep production teams aligned and
              reduce variation across shifts and batches.
            </p>
          </div>

          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Customer and Consumer Confidence</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              A controlled operating environment backed by independent certification reassures retail chains, export
              buyers, institutional clients, and end consumers that products are handled safely.
            </p>
          </div>

          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Preventive Risk Management</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              By addressing biological, chemical, physical, and allergen hazards during raw-material intake, processing,
              storage, and distribution, organizations lower the likelihood of spoilage, recalls, and product losses.
            </p>
          </div>

          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Regulatory Readiness &amp; Traceability</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Maintaining lot traceability, supplier approvals, and validated monitoring records supports compliance
              with food safety authorities such as FSSAI and international export requirements, and provides documented
              due diligence if an incident occurs.
            </p>
          </div>
        </div>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Seven Basic Principles of HACCP</h3>
        <ol className="list-decimal pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-500 marker:font-medium">
          <li>Conduct a hazard analysis across biological, chemical, physical, and allergen risks.</li>
          <li>Determine Critical Control Points (CCPs) where control is essential to prevent or eliminate a hazard.</li>
          <li>Establish critical limits (such as temperature, time, pH, or moisture) for each CCP.</li>
          <li>Establish monitoring procedures to verify each CCP stays within safe limits.</li>
          <li>Establish corrective actions whenever monitoring indicates a deviation.</li>
          <li>Establish verification and validation procedures to confirm the HACCP plan works effectively.</li>
          <li>Establish record-keeping and documentation procedures for traceability and audits.</li>
        </ol>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Who Needs ISO 22000?</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ISO 22000 applies to direct and indirect participants in the food supply chain, including food and beverage
          manufacturers, dairy and bakery units, spice and grain processors, meat and seafood exporters, cold storages
          and transport operators, packaging-material suppliers, ingredient and additive producers, catering firms,
          hotels, cloud kitchens, and retail chains.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Documentation Typically Reviewed</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>Food safety policy, FSMS scope, and designated food safety team details</li>
          <li>Product descriptions, intended use notes, and verified process flow diagrams</li>
          <li>Prerequisite Programmes (sanitation, pest control, water quality, personal hygiene, cleaning schedules)</li>
          <li>Hazard analysis worksheets, OPRP determinations, and HACCP plan</li>
          <li>Supplier approval lists, raw material specifications, and lot traceability/recall test records</li>
          <li>Equipment calibration, lab testing reports, training logs, and non-conforming product records</li>
          <li>Internal audit findings, corrective actions, and management review minutes</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Certification &amp; Audit Process</h3>
        <ol className="list-decimal pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-500 marker:font-medium">
          <li><strong className="font-semibold text-gray-900">Gap Assessment:</strong> Reviewing facility hygiene, process flows, and existing records against ISO 22000:2018 and applicable food safety laws.</li>
          <li><strong className="font-semibold text-gray-900">Food Safety Team &amp; HACCP Setup:</strong> Documenting PRPs, verifying flow diagrams on the shop floor, and finalizing hazard controls.</li>
          <li><strong className="font-semibold text-gray-900">Implementation &amp; Mock Recall:</strong> Running monitoring logs, training food handlers, testing traceability with a mock recall, and completing internal audits.</li>
          <li><strong className="font-semibold text-gray-900">Stage 1 &amp; Stage 2 Audits:</strong> Document review followed by thorough on-site inspection of hygiene, CCP monitoring, and records.</li>
          <li><strong className="font-semibold text-gray-900">Three-Year Cycle:</strong> Annual surveillance audits and a recertification audit in year three to keep the certificate active.</li>
        </ol>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Common Questions</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">What is the difference between ISO 22000 and HACCP?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              HACCP focuses specifically on identifying and controlling food safety hazards during production. ISO
              22000 incorporates HACCP and adds the broader management system layer — policy, leadership, communication,
              internal audits, and continual improvement.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Can packaging or logistics companies get ISO 22000?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yes. Food-contact packaging manufacturers, warehouses, cold-chain transporters, and even cleaning-chemical
              suppliers use ISO 22000 to prove their part of the chain does not introduce food safety hazards.
            </p>
          </div>
        </div>
      </div>
    </AboutLayout>
  )
}
