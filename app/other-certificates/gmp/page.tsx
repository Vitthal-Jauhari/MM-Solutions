import type { Metadata } from "next"
import AboutLayout from "@/components/about-layout"

export const metadata: Metadata = {
  title: "GMP Certification - MM Solutions",
  description:
    "Get GMP (Good Manufacturing Practice) certification. Ensure quality in pharmaceutical and food manufacturing.",
}

export default function GMPPage() {
  return (
    <AboutLayout
      title="GMP Certification"
      breadcrumb="GMP Certification"
      pageId="WP709"
      lastUpdated="07 Jun, 2025, 12:30PM"
      certificationType="GMP"
    >
      <div className="max-w-[65ch]">
        <h3 className="text-2xl font-bold tracking-tight text-[#033097] mb-3">Overview</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Good Manufacturing Practice (GMP) is a quality assurance framework confirming that products are consistently
          produced, tested, packaged, and stored according to defined quality and hygiene standards. End-product
          testing alone cannot detect every defect — GMP builds safety and consistency into every step of production.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          Widely expected across pharmaceuticals, nutraceuticals, food and beverages, cosmetics, Ayurveda/herbal
          products, and medical supplies, GMP helps prevent contamination, mix-ups, labeling errors, and batch-to-batch
          variability before products reach customers.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">The Five Core Pillars of GMP</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li><strong className="font-semibold text-gray-900">People:</strong> Qualified, medically fit, and trained staff following strict hygiene, gowning, and role responsibilities.</li>
          <li><strong className="font-semibold text-gray-900">Premises:</strong> Clean, well-lit, properly zoned facilities designed to prevent pest entry, cross-contamination, and workflow mix-ups.</li>
          <li><strong className="font-semibold text-gray-900">Processes &amp; Equipment:</strong> Validated manufacturing methods paired with properly maintained, cleaned, and calibrated machinery.</li>
          <li><strong className="font-semibold text-gray-900">Products &amp; Materials:</strong> Controlled raw-material receipt, quarantine, approved suppliers, storage conditions, and lot traceability.</li>
          <li><strong className="font-semibold text-gray-900">Procedures &amp; Records:</strong> Clear, approved SOPs and contemporaneous Batch Manufacturing Records (BMRs) showing exactly what happened during each run.</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Key Benefits</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>
            <strong className="font-semibold text-gray-900">Minimizes contamination and mix-ups:</strong> Structured line clearance,
            sanitation, and segregation lower the risk of defective or unsafe batches.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Consistent product quality and safety:</strong> Customers receive
            reliable potency, purity, and shelf-life performance from batch to batch.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Stronger regulatory &amp; export readiness:</strong> Supports domestic
            licensing expectations as well as distributor, institutional, and international buyer audits.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Lower recall and waste costs:</strong> Catching deviations early
            protects margins and brand reputation.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Builds consumer and buyer trust:</strong> Independent verification
            gives distributors, pharmacies, retailers, and end users tangible assurance.
          </li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Additional Controls Auditors Check</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>Change control, deviation handling, and CAPA (Corrective and Preventive Action) logs</li>
          <li>Packaging, artwork verification, and labeling controls</li>
          <li>Quality Control (QC) laboratory testing, stability records, and retained control samples</li>
          <li>Water quality, HVAC/air-handling monitoring, and pest-control logs (where relevant)</li>
          <li>Customer complaint handling, traceability, and recall drill procedures</li>
          <li>Self-inspections (internal audits) and periodic management reviews</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Industries Applicable</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          GMP is essential for pharmaceutical and API manufacturers, herbal and Ayurvedic units, dietary supplement
          and nutraceutical makers, food and beverage processors, cosmetics and personal-care brands, medical device
          components, and contract manufacturers (third-party/loan-license facilities).
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Certification &amp; Audit Process</h3>
        <ol className="list-decimal pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-500 marker:font-medium">
          <li><strong className="font-semibold text-gray-900">Facility &amp; Gap Assessment:</strong> Inspecting layout, material/personnel flow, hygiene, and existing SOPs against applicable GMP guidelines.</li>
          <li><strong className="font-semibold text-gray-900">Documentation &amp; Process Controls:</strong> Preparing SOPs, batch records, sanitation schedules, QC protocols, and CAPA systems.</li>
          <li><strong className="font-semibold text-gray-900">Implementation &amp; Staff Training:</strong> Rolling out hygiene practices, calibration checks, internal audits, and mock traceability checks.</li>
          <li><strong className="font-semibold text-gray-900">External Certification Audit:</strong> Reviewing records and inspecting live manufacturing, warehouse, packaging, and QC areas.</li>
          <li><strong className="font-semibold text-gray-900">Surveillance &amp; Renewal:</strong> Periodic audits and ongoing self-inspections to keep practices compliant as products or volumes change.</li>
        </ol>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Common Questions</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Which GMP guidelines apply to my product?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The exact requirements depend on your sector and target markets — for example, pharmaceutical units
              follow WHO-GMP or Schedule M guidelines, food manufacturers align with Codex/FSSAI hygiene rules, and
              cosmetics manufacturers often follow ISO 22716.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Can GMP be combined with ISO 9001 or HACCP?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yes. Food and nutraceutical companies commonly pair GMP with HACCP or ISO 22000, while cosmetics and
              pharma suppliers pair GMP with ISO 9001 for broader business-process management.
            </p>
          </div>
        </div>
      </div>
    </AboutLayout>
  )
}
