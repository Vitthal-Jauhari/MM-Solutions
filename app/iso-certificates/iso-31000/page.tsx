import type { Metadata } from "next"
import AboutLayout from "@/components/about-layout"

export const metadata: Metadata = {
  title: "ISO 31000 Certification - MM Solutions",
  description:
    "Get ISO 31000 Risk Management certification. Improve decision-making and manage uncertainty effectively.",
}

export default function ISO31000Page() {
  return (
    <AboutLayout
      title="ISO 31000 Certification"
      breadcrumb="ISO 31000 Certification"
      pageId="WP711"
      lastUpdated="07 Jun, 2025, 01:15PM"
      certificationType="ISO 31000"
    >
      <div className="max-w-[65ch]">
        <h3 className="text-2xl font-bold tracking-tight text-[#033097] mb-3">Overview</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ISO 31000:2018 provides internationally recognized guidelines for Enterprise Risk Management (ERM). It helps
          organizations of any size or sector make better-informed decisions, manage uncertainty, protect assets, and
          embed structured risk thinking into leadership, governance, and daily operations.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          Unlike requirements standards such as ISO 9001 or ISO 27001, ISO 31000 is published as a guidance standard
          rather than a certifiable management system specification. Organizations adopt it to build a tailored risk
          framework and may engage independent assessors for gap reviews, compliance evaluations, or statements of
          alignment rather than accredited certification.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Key Benefits</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>
            <strong className="font-semibold text-gray-900">Consistent risk identification and control:</strong> Replaces ad-hoc
            firefighting with a repeatable way to spot strategic, operational, financial, and compliance risks early.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Better decision-making:</strong> Equips leadership to weigh trade-offs,
            uncertainties, and upside opportunities before committing capital or launching initiatives.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Improved stakeholder confidence:</strong> Transparent governance
            reassures boards, investors, lenders, regulators, and key clients.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Focused resource allocation:</strong> Directs budget, staff, and
            controls toward the exposures that actually matter most to objectives.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Stronger resilience and governance:</strong> Prepares teams to handle
            disruptions, supply shocks, regulatory changes, and crisis events with clearer ownership.
          </li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Eight Core Principles of ISO 31000:2018</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li><strong className="font-semibold text-gray-900">Integrated:</strong> Risk management sits inside all organizational activities, not in an isolated silo.</li>
          <li><strong className="font-semibold text-gray-900">Structured and comprehensive:</strong> Consistent methods deliver comparable, reliable results.</li>
          <li><strong className="font-semibold text-gray-900">Customized:</strong> Framework and criteria match the organization&apos;s exact context and goals.</li>
          <li><strong className="font-semibold text-gray-900">Inclusive:</strong> Relevant stakeholders share insights so blind spots are reduced.</li>
          <li><strong className="font-semibold text-gray-900">Dynamic:</strong> Risk registers evolve as internal and external conditions change.</li>
          <li><strong className="font-semibold text-gray-900">Best available information:</strong> Assessments combine historical data, current reality, and clear assumptions.</li>
          <li><strong className="font-semibold text-gray-900">Human and cultural factors:</strong> Accounts for how behavior and workplace culture shape real-world risk.</li>
          <li><strong className="font-semibold text-gray-900">Continual improvement:</strong> Strengthened steadily through learning and experience.</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">The Risk Management Process</h3>
        <ol className="list-decimal pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-500 marker:font-medium">
          <li><strong className="font-semibold text-gray-900">Scope, Context &amp; Criteria:</strong> Defining objectives, risk appetite, scoring scales, and boundaries.</li>
          <li><strong className="font-semibold text-gray-900">Risk Identification:</strong> Finding what could prevent, delay, or enhance achievement of objectives.</li>
          <li><strong className="font-semibold text-gray-900">Risk Analysis:</strong> Assessing likelihood, consequence, existing controls, and uncertainty.</li>
          <li><strong className="font-semibold text-gray-900">Risk Evaluation:</strong> Prioritizing which risks require active treatment versus monitoring or acceptance.</li>
          <li><strong className="font-semibold text-gray-900">Risk Treatment:</strong> Selecting mitigation plans, owners, timelines, and residual risk targets.</li>
          <li><strong className="font-semibold text-gray-900">Monitoring, Review &amp; Recording:</strong> Tracking indicators continuously and reporting clearly to leadership.</li>
        </ol>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Who Uses ISO 31000?</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ISO 31000 is used across banking and financial services, manufacturing, infrastructure and EPC projects,
          healthcare, pharmaceuticals, IT enterprises, energy companies, logistics firms, public-sector bodies, and
          growing SMEs preparing for investor scrutiny or expansion.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Documentation &amp; Implementation Support</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          A practical ISO 31000 rollout typically produces a risk management policy, governance charter, scoring matrix,
          enterprise and departmental risk registers, treatment action plans, key risk indicators (KRIs), and periodic
          board or management review summaries. It also strengthens the risk-based thinking clauses inside ISO 9001,
          ISO 14001, ISO 45001, and ISO/IEC 27001.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Common Questions</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Is ISO 31000 a certifiable standard like ISO 9001?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              No. ISO explicitly designates ISO 31000:2018 as guidelines not intended for accredited certification.
              Instead, organizations use it to design their risk management framework and verify maturity through
              internal reviews or independent gap assessments and compliance attestations.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Can ISO 31000 work alongside existing ISO certifications?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yes. Using one shared risk methodology across quality, environment, safety, and information security
              eliminates conflicting scoring scales and gives leadership a unified view of exposure.
            </p>
          </div>
        </div>
      </div>
    </AboutLayout>
  )
}
