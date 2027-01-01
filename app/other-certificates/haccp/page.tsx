import type { Metadata } from "next"
import AboutLayout from "@/components/about-layout"

export const metadata: Metadata = {
  title: "HACCP Certification - MM Solutions",
  description: "Get HACCP (Hazard Analysis Critical Control Points) certification. Ensure food safety and quality.",
}

export default function HACCPPage() {
  return (
    <AboutLayout
      title="HACCP Certification"
      breadcrumb="HACCP Certification"
      pageId="WP707"
      lastUpdated="07 Jun, 2025, 12:00PM"
      certificationType="HACCP"
    >
      <div className="max-w-[65ch]">
        <h3 className="text-2xl font-bold tracking-tight text-[#033097] mb-3">HACCP (Hazard Analysis and Critical Control Points)</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          HACCP is an internationally recognized, science-based preventive system for managing food safety. Instead of
          relying solely on inspecting finished products, it identifies biological, chemical, physical, and allergen
          hazards across production and puts controls in place before unsafe food can reach consumers.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          Built on Codex Alimentarius guidelines, a HACCP plan sits on top of Good Hygiene Practices (GHPs) and
          Prerequisite Programmes (PRPs) such as cleaning, pest control, water safety, and personal hygiene — letting
          teams concentrate close monitoring on the exact steps where risk is highest.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Preliminary Preparation Steps</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Before applying the seven HACCP principles, food businesses complete five foundational steps:
        </p>
        <ol className="list-decimal pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-500 marker:font-medium">
          <li>Assemble a multidisciplinary HACCP team familiar with operations and food safety.</li>
          <li>Describe each product, its ingredients, packaging, storage conditions, and shelf life.</li>
          <li>Identify the intended use and target consumer groups (including vulnerable populations).</li>
          <li>Construct a clear process flow diagram covering every step from receiving to dispatch.</li>
          <li>Verify the flow diagram on-site during live operations across shifts.</li>
        </ol>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Seven HACCP Principles</h3>
        <ol className="list-decimal pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-500 marker:font-medium">
          <li><strong className="font-semibold text-gray-900">Conduct a hazard analysis:</strong> Evaluate biological, chemical, physical, and allergen hazards at every process step.</li>
          <li><strong className="font-semibold text-gray-900">Determine Critical Control Points (CCPs):</strong> Identify the specific steps where control is essential to prevent, eliminate, or reduce a hazard to safe levels.</li>
          <li><strong className="font-semibold text-gray-900">Establish critical limits:</strong> Set measurable limits such as cooking temperature, chilling time, pH, water activity, or metal-detector sensitivity.</li>
          <li><strong className="font-semibold text-gray-900">Establish monitoring procedures:</strong> Define who checks each CCP, how, and how frequently so deviations are caught in real time.</li>
          <li><strong className="font-semibold text-gray-900">Establish corrective actions:</strong> Document immediate steps for isolating affected batches and correcting the root cause when a limit is breached.</li>
          <li><strong className="font-semibold text-gray-900">Establish verification procedures:</strong> Confirm through audits, calibration, and periodic testing that the HACCP plan actually works.</li>
          <li><strong className="font-semibold text-gray-900">Establish record-keeping and documentation:</strong> Maintain accurate monitoring, corrective-action, training, and verification logs for traceability.</li>
        </ol>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Key Benefits</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>
            <strong className="font-semibold text-gray-900">Food Safety Assurance:</strong> Prevents biological, chemical, and
            physical contamination systematically rather than reacting after shipment.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Regulatory Compliance:</strong> Aligns with food safety regulations
            and FSSAI hygiene expectations for food business operators.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Lower Recall &amp; Waste Risk:</strong> Early intervention reduces
            spoilage, customer complaints, product withdrawals, and brand damage.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Export &amp; Buyer Acceptance:</strong> Commonly requested by hotels,
            retail chains, airlines, institutional caterers, and overseas importers.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Stronger Team Accountability:</strong> Frontline operators know
            exact limits, checks, and escalation actions for every critical step.
          </li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Industries Applicable</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          HACCP applies across the entire food sector — food and beverage processors, dairies, bakeries, spice and
          oil mills, meat and seafood units, ready-to-eat kitchens, catering firms, hotels, restaurants, cloud
          kitchens, cold storages, retail outlets, and ingredient suppliers.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Documentation Typically Reviewed</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>HACCP team charter, product descriptions, and verified flow diagrams</li>
          <li>Prerequisite Programme records (sanitation, pest control, water potability, hygiene, maintenance)</li>
          <li>Hazard analysis worksheets, CCP decision trees, and HACCP plan summary</li>
          <li>Daily CCP monitoring sheets, calibration logs, and corrective-action records</li>
          <li>Supplier approvals, allergen controls, lab test reports, and mock-recall results</li>
          <li>Food-handler training records, internal audit findings, and verification reviews</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Common Questions</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Should I choose HACCP or ISO 22000?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              HACCP is a focused food-hazard control certification and is often the right starting point for smaller
              food units, kitchens, or caterers. ISO 22000 includes HACCP while adding a full ISO management system
              framework, making it preferred by larger manufacturers and multi-site exporters.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">How often should a HACCP plan be reviewed?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Review it at least annually and immediately whenever recipes, ingredients, suppliers, equipment,
              packaging, processing steps, or applicable food regulations change.
            </p>
          </div>
        </div>
      </div>
    </AboutLayout>
  )
}
