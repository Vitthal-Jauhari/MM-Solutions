import type { Metadata } from "next"
import Link from "next/link"
import AboutLayout from "@/components/about-layout"

export const metadata: Metadata = {
  title: "ISO 9001 Certification - MM Solutions",
  description:
    "Get ISO 9001:2015 Quality Management System certification with MM Solutions. Improve quality, efficiency and customer satisfaction.",
}

export default function ISO9001Page() {
  return (
    <AboutLayout
      title="ISO 9001 Certification"
      breadcrumb="ISO 9001 Certification"
      pageId="WP701"
      lastUpdated="07 Jun, 2025, 10:30AM"
      certificationType="ISO 9001"
    >
      <div className="max-w-[65ch]">
        <h3 className="text-2xl font-bold tracking-tight text-[#033097] mb-3">Overview</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          We are living in a competitive market governed by international standards, where products and services are
          judged by consistency and reliability. A structured Quality Management System (QMS) helps organizations
          deliver predictable outcomes, reduce rework, and strengthen customer confidence over the long term.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          Any organization looking to expand into new markets, improve customer satisfaction, lower operating costs,
          build its brand reputation, or establish repeatable internal processes benefits from implementing a Quality
          Management System aligned with ISO 9001.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">ISO 9001:2015 (Quality Management Systems)</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ISO 9001 is the world&apos;s most widely adopted quality management standard, used by organizations across
          more than 170 countries. It is the only standard in the ISO 9000 family against which an organization can be
          audited and certified by an independent certification body. Its process-based structure also aligns closely
          with other widely used standards such as ISO 14001, ISO 45001, and sector-specific schemes including ISO
          13485 for medical devices.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          Revised in 2015 to replace ISO 9001:2008, the current edition introduced the Annex SL high-level structure,
          stronger leadership involvement, and risk-based thinking so that quality management fits directly into
          day-to-day business strategy rather than operating as a separate paperwork exercise.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Seven Quality Management Principles</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Every requirement in ISO 9001:2015 builds on seven foundational principles that guide how leadership and
          teams run the business:
        </p>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>
            <strong className="font-semibold text-gray-900">Customer Focus:</strong> Understanding current and future customer
            needs and consistently meeting or exceeding expectations.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Leadership:</strong> Establishing clear direction, policy, and
            accountability so teams work toward shared quality objectives.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Engagement of People:</strong> Empowering competent employees at every
            level to take ownership of quality in their own processes.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Process Approach:</strong> Managing activities as interconnected
            processes with defined inputs, outputs, owners, and measures.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Improvement:</strong> Treating audits, feedback, and nonconformities
            as opportunities to refine performance continuously.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Evidence-Based Decision Making:</strong> Relying on accurate data,
            performance metrics, and monitoring records rather than assumptions.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Relationship Management:</strong> Building dependable partnerships
            with suppliers, contractors, and other interested parties.
          </li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Core Structure (Clauses 4 to 10)</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Following the Plan-Do-Check-Act (PDCA) cycle, the auditable requirements of ISO 9001:2015 span seven clauses:
        </p>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li><strong className="font-semibold text-gray-900">Clause 4 — Context of the Organization:</strong> Identifying internal and external issues, interested parties, and QMS scope.</li>
          <li><strong className="font-semibold text-gray-900">Clause 5 — Leadership:</strong> Quality policy, roles, responsibilities, and management commitment.</li>
          <li><strong className="font-semibold text-gray-900">Clause 6 — Planning:</strong> Addressing risks and opportunities, setting measurable quality objectives, and planning changes.</li>
          <li><strong className="font-semibold text-gray-900">Clause 7 — Support:</strong> Resources, competence, awareness, internal/external communication, and documented information.</li>
          <li><strong className="font-semibold text-gray-900">Clause 8 — Operation:</strong> Operational planning, customer requirements, design/development, supplier control, production, and release.</li>
          <li><strong className="font-semibold text-gray-900">Clause 9 — Performance Evaluation:</strong> Monitoring, customer satisfaction tracking, internal audits, and management review.</li>
          <li><strong className="font-semibold text-gray-900">Clause 10 — Improvement:</strong> Nonconformity handling, corrective actions, and continual improvement.</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Key Benefits</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>
            <strong className="font-semibold text-gray-900">Save money and time:</strong> Through streamlined processes, clearer
            accountability, and fewer defects or rework cycles that raise operational efficiency.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Minimize risk:</strong> By consistently achieving a defined level of
            quality so products and services are far less likely to fall short of customer expectations.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Qualify for tenders and contracts:</strong> Many government
            departments, PSUs, and enterprise buyers list ISO 9001 certification as a mandatory vendor eligibility
            criterion.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Increase competitiveness:</strong> A well-maintained QMS demonstrates
            organizational discipline to customers, investors, and global supply-chain partners.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Gain market recognition:</strong> ISO 9001 is the world&apos;s most
            widely recognized quality management benchmark, helping establish credibility when entering new markets.
          </li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Who Should Get Certified?</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Because ISO 9001 is intentionally generic and scalable, it applies equally well to startups, SMEs, and
          multi-site enterprises across nearly every sector. Common adopters include manufacturing plants, engineering
          and construction firms, IT and software companies, healthcare facilities, educational institutions, logistics
          operators, traders, wholesalers, and professional service providers.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          IT and engineering teams looking to go further often pair ISO 9001 with{" "}
          <Link href="/cmmi" className="text-[#033097] font-medium hover:underline">
            CMMI V3.0
          </Link>{" "}
          (
          <Link href="/cmmi/level-3" className="text-[#033097] font-medium hover:underline">
            Level 3
          </Link>{" "}
          or{" "}
          <Link href="/cmmi/level-5" className="text-[#033097] font-medium hover:underline">
            Level 5
          </Link>
          ) to strengthen delivery execution and maturity benchmarking.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Documentation Typically Required</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ISO 9001:2015 does not mandate a rigid template or a traditional quality manual, though many organizations
          keep one for clarity. Auditors typically expect documented evidence covering:
        </p>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>QMS scope statement and quality policy</li>
          <li>Measurable quality objectives and progress records</li>
          <li>Process descriptions, work instructions, and supplier evaluation records</li>
          <li>Risk and opportunity assessment logs</li>
          <li>Training, competence, and equipment calibration records (where applicable)</li>
          <li>Nonconformity, customer complaint, and corrective action registers</li>
          <li>Internal audit reports and management review meeting minutes</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Certification &amp; Audit Process</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Achieving ISO 9001 certification with an independent certification body follows a structured cycle:
        </p>
        <ol className="list-decimal pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-500 marker:font-medium">
          <li><strong className="font-semibold text-gray-900">Gap Analysis:</strong> Reviewing existing practices against ISO 9001:2015 requirements to identify missing controls or records.</li>
          <li><strong className="font-semibold text-gray-900">Documentation &amp; Implementation:</strong> Preparing policies, SOPs, and risk registers, then running the system long enough to generate real operating records.</li>
          <li><strong className="font-semibold text-gray-900">Internal Audit &amp; Management Review:</strong> Checking system effectiveness internally and resolving findings before external assessment.</li>
          <li><strong className="font-semibold text-gray-900">Stage 1 Audit:</strong> Document and readiness review by the certification body&apos;s auditor.</li>
          <li><strong className="font-semibold text-gray-900">Stage 2 Audit:</strong> On-site or remote verification that processes operate as documented; major nonconformities are closed before approval.</li>
          <li><strong className="font-semibold text-gray-900">Certification &amp; Surveillance:</strong> Certificates are typically valid for three years, maintained through annual surveillance audits and a recertification audit in year three.</li>
        </ol>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Common Questions</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Does a small business or new company qualify for ISO 9001?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yes. There is no minimum employee count or company size. The standard scales to your operations as long as
              core processes are defined, active, and producing verifiable records for the auditor to review.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">What is the difference between IAF and non-IAF ISO 9001 certificates?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              IAF-accredited certificates are issued by bodies accredited under an International Accreditation Forum
              Multilateral Recognition Arrangement (MLA) signatory and are generally required for international trade,
              government tenders, and major corporate buyers. Non-IAF certificates are issued outside that MLA network
              and are sometimes accepted for basic internal or local needs.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Can ISO 9001 be combined with ISO 14001 or ISO 45001?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yes. Because all three share the same Annex SL clause structure, organizations frequently implement them
              together as an Integrated Management System (IMS), reducing duplicate documentation and audit effort.
            </p>
          </div>
        </div>
      </div>
    </AboutLayout>
  )
}
