import type { Metadata } from "next"
import AboutLayout from "@/components/about-layout"

export const metadata: Metadata = {
  title: "ISO 50001 Certification - MM Solutions",
  description: "Get ISO 50001 Energy Management System certification. Improve energy efficiency and reduce costs.",
}

export default function ISO50001Page() {
  return (
    <AboutLayout
      title="ISO 50001 Certification"
      breadcrumb="ISO 50001 Certification"
      pageId="WP708"
      lastUpdated="07 Jun, 2025, 12:15PM"
      certificationType="ISO 50001"
    >
      <div className="max-w-[65ch]">
        <h3 className="text-2xl font-bold tracking-tight text-[#033097] mb-3">Overview</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ISO 50001:2018 is the international standard for Energy Management Systems (EnMS). It gives organizations a
          structured, data-driven framework to understand where energy is used, reduce avoidable waste, lower energy
          intensity, and steadily improve energy performance across facilities and operations.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          Built on the Annex SL structure and the Plan-Do-Check-Act cycle, ISO 50001 aligns cleanly with ISO 9001 and
          ISO 14001. Rather than relying on one-off energy audits, it turns energy efficiency into an ongoing
          management discipline backed by clear baselines, targets, and verified measurements.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Key Benefits</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>
            <strong className="font-semibold text-gray-900">Lower energy costs and waste:</strong> Pinpoints inefficient equipment,
            idle loads, compressed-air leaks, and poor scheduling so savings become repeatable.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Reduced greenhouse gas emissions:</strong> Lower electricity and fuel
            consumption directly reduces Scope 1 and Scope 2 carbon footprints.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Stronger regulatory &amp; ESG readiness:</strong> Supports energy
            compliance, sustainability disclosures, and customer decarbonization requirements.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Better capital planning:</strong> Gives leadership objective data to
            prioritize upgrades such as VFDs, LED lighting, heat recovery, boilers, or renewable power.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Enhanced corporate reputation:</strong> Demonstrates credible
            commitment to efficient, responsible operations to clients, lenders, and stakeholders.
          </li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Core Concepts of ISO 50001:2018</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li><strong className="font-semibold text-gray-900">Energy Review:</strong> Analyzing past and current energy sources (electricity, diesel, natural gas, steam, solar) and usage patterns.</li>
          <li><strong className="font-semibold text-gray-900">Significant Energy Uses (SEUs):</strong> Focusing attention on the machines, lines, HVAC systems, or buildings that drive the largest share of consumption or offer the biggest savings potential.</li>
          <li><strong className="font-semibold text-gray-900">Energy Baseline (EnB):</strong> Establishing a documented reference point, normalized for relevant variables such as production output or weather.</li>
          <li><strong className="font-semibold text-gray-900">Energy Performance Indicators (EnPIs):</strong> Defining measurable ratios (such as kWh per unit produced) to confirm whether performance is truly improving.</li>
          <li><strong className="font-semibold text-gray-900">Design &amp; Procurement Controls:</strong> Factoring life-cycle energy efficiency into new equipment purchases, renovations, and facility designs.</li>
          <li><strong className="font-semibold text-gray-900">Monitoring, Audit &amp; Management Review:</strong> Verifying meter accuracy, analyzing variance, and updating targets each cycle.</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Industries That Benefit Most</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ISO 50001 adds value anywhere energy represents a significant operating expense or sustainability priority —
          including steel, cement, textiles, automotive, plastics, paper, chemicals, food and beverage processing,
          cold storages, hospitals, hotels, commercial campuses, airports, and data centers.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Documentation Typically Required</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>Energy policy, EnMS scope, and defined energy team responsibilities</li>
          <li>Energy review data, utility bills, meter inventory, and list of Significant Energy Uses (SEUs)</li>
          <li>Energy Baselines (EnBs), Energy Performance Indicators (EnPIs), and normalization records</li>
          <li>Energy objectives, targets, and improvement action plans</li>
          <li>Operational control and maintenance procedures affecting SEUs</li>
          <li>Energy-data collection plans, calibration records, and procurement criteria</li>
          <li>Internal audit reports, corrective actions, and management review minutes</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Certification &amp; Audit Process</h3>
        <ol className="list-decimal pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-500 marker:font-medium">
          <li><strong className="font-semibold text-gray-900">Energy Baseline &amp; Gap Review:</strong> Gathering utility records, identifying metering gaps, and evaluating existing practices against ISO 50001:2018.</li>
          <li><strong className="font-semibold text-gray-900">Energy Planning &amp; EnPI Setup:</strong> Identifying SEUs, setting baselines and measurable targets, and documenting operational controls.</li>
          <li><strong className="font-semibold text-gray-900">Implementation &amp; Verification:</strong> Executing efficiency actions, tracking meter readings, training operators, and running internal audits.</li>
          <li><strong className="font-semibold text-gray-900">Stage 1 &amp; Stage 2 Audits:</strong> Document readiness check followed by on-site verification of energy data, SEU controls, and demonstrable performance improvement.</li>
          <li><strong className="font-semibold text-gray-900">Three-Year Cycle:</strong> Annual surveillance audits and recertification in year three, continually demonstrating maintained or improved energy performance.</li>
        </ol>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Common Questions</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">How does ISO 50001 differ from ISO 14001?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              ISO 14001 covers broad environmental impacts such as waste, water, emissions, and compliance. ISO 50001
              goes much deeper into energy measurement, baselines, SEUs, and verified performance improvement — and
              organizations frequently integrate both standards.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Do we need to install sub-meters on every machine?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Not necessarily. Metering should be proportionate to your Significant Energy Uses so you can reliably
              track, normalize, and verify performance where energy consumption actually concentrates.
            </p>
          </div>
        </div>
      </div>
    </AboutLayout>
  )
}
