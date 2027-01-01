import type { Metadata } from "next"
import AboutLayout from "@/components/about-layout"

export const metadata: Metadata = {
  title: "SA 8000 Certification - MM Solutions",
  description: "Get SA 8000 Social Accountability certification. Ensure ethical business practices and worker rights.",
}

export default function SA8000Page() {
  return (
    <AboutLayout
      title="SA 8000 Certification"
      breadcrumb="SA 8000 Certification"
      pageId="WP706"
      lastUpdated="07 Jun, 2025, 11:45AM"
      certificationType="SA 8000"
    >
      <div className="max-w-[65ch]">
        <h3 className="text-2xl font-bold tracking-tight text-[#033097] mb-3">SA 8000 Social Accountability Certification</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          SA 8000 is the world&apos;s leading auditable social accountability standard for workplaces. Developed by
          Social Accountability International (SAI), it helps organizations of any size demonstrate fair, ethical, and
          safe treatment of workers across their operations and supply chains.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          Its requirements draw from conventions of the International Labour Organization (ILO), the Universal
          Declaration of Human Rights, and the UN Convention on the Rights of the Child, organized within a management
          system framework familiar to organizations using ISO 9001 or ISO 14001.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Nine Core Elements of SA 8000</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li><strong className="font-semibold text-gray-900">Child Labor:</strong> Strict prohibition of child labor and clear remediation policies for young-worker protection.</li>
          <li><strong className="font-semibold text-gray-900">Forced or Compulsory Labor:</strong> Zero tolerance for bonded labor, withheld identity documents, coercion, or debt bondage.</li>
          <li><strong className="font-semibold text-gray-900">Health and Safety:</strong> Safe, hygienic workplaces, drinking water, emergency exits, fire safety, PPE, and training.</li>
          <li><strong className="font-semibold text-gray-900">Freedom of Association &amp; Collective Bargaining:</strong> Respecting workers&apos; right to form or join worker committees or unions without retaliation.</li>
          <li><strong className="font-semibold text-gray-900">Discrimination:</strong> Equal opportunity in hiring, pay, promotion, training, and termination regardless of gender, caste, religion, age, or background.</li>
          <li><strong className="font-semibold text-gray-900">Disciplinary Practices:</strong> Prohibiting verbal abuse, corporal punishment, coercion, or unlawful wage deductions.</li>
          <li><strong className="font-semibold text-gray-900">Working Hours:</strong> Complying with statutory limits, overtime caps, voluntary overtime, and mandatory weekly rest days.</li>
          <li><strong className="font-semibold text-gray-900">Remuneration:</strong> Paying at least statutory minimum wages (and progressing toward living-wage expectations) transparently and on time.</li>
          <li><strong className="font-semibold text-gray-900">Management System:</strong> Establishing policies, a Social Performance Team (SPT), grievance channels, supplier monitoring, and continual improvement.</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Key Benefits</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>
            <strong className="font-semibold text-gray-900">Stronger Brand Reputation:</strong> Demonstrates verifiable ethical
            practices to global brands, retailers, and socially conscious buyers.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Access to Export Supply Chains:</strong> Frequently valued in retail,
            apparel, home textiles, footwear, electronics, and packaging export markets.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Lower Labor &amp; Audit Risk:</strong> Proactive oversight reduces
            compliance failures, penalties, and repeat buyer social-audit findings.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Better Retention &amp; Morale:</strong> Fair pay, safe conditions, and
            confidential grievance channels help lower absenteeism and worker turnover.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Legal Compliance Alignment:</strong> Supports ongoing adherence to
            national labor statutes, working-hour rules, and social-security obligations.
          </li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Who Should Get Certified?</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          SA 8000 is particularly valuable for garment and textile exporters, leather and footwear units, handicrafts,
          furniture, light engineering, electronics assembly, agro-processing, printing and packaging firms, and any
          manufacturer supplying multinational brands with ethical-sourcing requirements.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Documentation Typically Reviewed</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>Social Accountability Policy and appointed Social Performance Team (with worker representatives)</li>
          <li>Attendance, shift, overtime, leave, payroll, and statutory contribution (PF/ESI) records</li>
          <li>Age verification, recruitment, contract-labor, and non-discrimination policies</li>
          <li>Grievance register, anonymous suggestion channels, and resolution evidence</li>
          <li>Health &amp; safety risk assessments, fire safety certificates, and medical/first-aid records</li>
          <li>Supplier/subcontractor social risk assessments and corrective-action tracking</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Certification &amp; Audit Process</h3>
        <ol className="list-decimal pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-500 marker:font-medium">
          <li><strong className="font-semibold text-gray-900">Baseline &amp; Labor Compliance Review:</strong> Assessing payroll, working hours, safety, grievance handling, and contractor records against SA 8000.</li>
          <li><strong className="font-semibold text-gray-900">Social Performance Team &amp; System Setup:</strong> Forming the management-worker SPT, updating policies, and training supervisors and staff.</li>
          <li><strong className="font-semibold text-gray-900">Internal Audit &amp; Remediation:</strong> Conducting internal checks and worker interviews, closing nonconformities before external assessment.</li>
          <li><strong className="font-semibold text-gray-900">Stage 1 &amp; Stage 2 Certification Audits:</strong> Document review followed by on-site walkthroughs, record verification, and confidential worker interviews (often including unannounced follow-ups).</li>
          <li><strong className="font-semibold text-gray-900">Ongoing Surveillance:</strong> Regular surveillance audits (typically semi-annual) over a three-year cycle to verify sustained compliance.</li>
        </ol>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Common Questions</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Are confidential worker interviews part of an SA 8000 audit?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yes. Independent auditors speak directly with a sample of workers away from management to confirm that
              written policies reflect actual working hours, pay, safety, and respect on the shop floor.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Does SA 8000 also cover contract or temporary workers?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yes. All personnel under the organization&apos;s control — including contracted, piece-rate, and agency
              workers — fall within scope, and key suppliers/subcontractors must also be monitored.
            </p>
          </div>
        </div>
      </div>
    </AboutLayout>
  )
}
