import type { Metadata } from "next"
import Link from "next/link"
import AboutLayout from "@/components/about-layout"

export const metadata: Metadata = {
  title: "ISO 27001 Certification - MM Solutions",
  description: "Get ISO 27001 Information Security Management System certification. Protect your information assets.",
}

export default function ISO27001Page() {
  return (
    <AboutLayout
      title="ISO 27001 Certification"
      breadcrumb="ISO 27001 Certification"
      pageId="WP704"
      lastUpdated="07 Jun, 2025, 11:15AM"
      certificationType="ISO 27001"
    >
      <div className="max-w-[65ch]">
        <h3 className="text-2xl font-bold tracking-tight text-[#033097] mb-3">Overview</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ISO/IEC 27001:2022 is the leading international standard for an Information Security Management System (ISMS).
          It provides a systematic, risk-based framework to protect sensitive business, customer, and personal
          information across people, processes, and technology.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          Updated in 2022 to reflect modern cloud, remote-work, and cybersecurity realities, the current edition keeps
          the core management system requirements (Clauses 4 to 10) while reorganizing Annex A into 93 streamlined
          controls grouped across four clear themes.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Core Principles (CIA Triad)</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          An ISMS preserves three foundational properties of information assets:
        </p>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li><strong className="font-semibold text-gray-900">Confidentiality:</strong> Ensuring data is accessible only to authorized individuals, systems, or processes.</li>
          <li><strong className="font-semibold text-gray-900">Integrity:</strong> Safeguarding accuracy and completeness against unauthorized alteration or corruption.</li>
          <li><strong className="font-semibold text-gray-900">Availability:</strong> Keeping systems and information reliably accessible to authorized users when needed.</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Annex A Control Themes (ISO/IEC 27001:2022)</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Based on your risk assessment, relevant security controls are selected and documented in the Statement of
          Applicability (SoA) across four categories:
        </p>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>
            <strong className="font-semibold text-gray-900">Organizational Controls (37):</strong> Information security policies,
            asset classification, access management, supplier and cloud security, threat intelligence, and incident
            response.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">People Controls (8):</strong> Background screening, security awareness
            training, confidentiality agreements, remote-working practices, and disciplinary processes.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Physical Controls (14):</strong> Secure perimeters, entry controls,
            equipment protection, clear-desk habits, cabling security, and secure disposal of media.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Technological Controls (34):</strong> Endpoint security, MFA and
            authentication, encryption, backup and redundancy, logging, vulnerability management, web filtering, and
            secure software development.
          </li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Key Benefits</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>
            <strong className="font-semibold text-gray-900">Secures confidential business data:</strong> Consistent protection for
            customer records, intellectual property, source code, contracts, and financial data.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Shortens enterprise sales reviews:</strong> Helps satisfy vendor
            security questionnaires and B2B procurement checks from global clients.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Supports regulatory alignment:</strong> Builds structured controls
            aligned with privacy and cybersecurity laws such as India&apos;s DPDP Act, GDPR expectations, and sectoral
            IT guidelines.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Reduces breach likelihood and impact:</strong> Proactive risk
            treatment, patch discipline, and backups lower disruption costs.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Strengthens incident response:</strong> Clearly assigned escalation
            roles and recovery tests prepare teams to respond quickly when threats occur.
          </li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Who Should Get Certified?</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ISO/IEC 27001 is widely adopted by SaaS and IT companies, fintech and financial services firms, healthcare
          providers, cloud and data-center operators, BPOs/KPOs, e-commerce platforms, legal and consulting firms,
          edtech organizations, and any business handling sensitive client or personal data.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Software and IT service organizations pairing security governance with delivery maturity often implement
          ISO/IEC 27001 alongside{" "}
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
          ).
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Key Documentation Typically Required</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>ISMS scope statement and top-level information security policy</li>
          <li>Information asset inventory with assigned owners and classification levels</li>
          <li>Risk assessment methodology, risk register, and Risk Treatment Plan (RTP)</li>
          <li>Statement of Applicability (SoA) covering all 93 Annex A controls</li>
          <li>Access control, backup, incident response, acceptable use, and vendor security policies</li>
          <li>Awareness training logs, vulnerability/penetration test records, and backup restoration evidence</li>
          <li>Internal audit reports, corrective action logs, and management review minutes</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Certification &amp; Audit Process</h3>
        <ol className="list-decimal pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-500 marker:font-medium">
          <li><strong className="font-semibold text-gray-900">Scoping &amp; Gap Assessment:</strong> Defining which products, teams, offices, and cloud systems sit in scope and reviewing existing controls.</li>
          <li><strong className="font-semibold text-gray-900">Risk Assessment &amp; SoA:</strong> Evaluating threats and vulnerabilities, selecting Annex A controls, and preparing the Risk Treatment Plan.</li>
          <li><strong className="font-semibold text-gray-900">Implementation &amp; Testing:</strong> Rolling out policies, technical safeguards, employee awareness sessions, access reviews, and backup/incident drills.</li>
          <li><strong className="font-semibold text-gray-900">Internal Audit &amp; Management Review:</strong> Testing control effectiveness internally and closing gaps before inviting external auditors.</li>
          <li><strong className="font-semibold text-gray-900">Stage 1 &amp; Stage 2 Audits:</strong> Documentation readiness check followed by evidence sampling across live systems and interviews with staff.</li>
          <li><strong className="font-semibold text-gray-900">Surveillance &amp; Recertification:</strong> Maintaining certification over a three-year cycle with annual surveillance audits and full recertification in year three.</li>
        </ol>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Common Questions</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Do we need to apply every Annex A control?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              No. You evaluate all 93 controls in your Statement of Applicability, implement those that address your
              risks or legal duties, and document a clear justification for any control marked as not applicable.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Can startups on AWS, Azure, or Google Cloud get certified?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yes. You do not need an on-premises server room; cloud providers cover physical data-center security
              under shared responsibility, while your ISMS covers configuration, access, code, endpoints, and vendors.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">How does ISO/IEC 27001 relate to SOC 2?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Both verify security governance, though ISO/IEC 27001 is a certifiable global management system standard
              while SOC 2 is an attestation report common in North America. There is substantial control overlap, so
              preparing for one significantly reduces the effort for the other.
            </p>
          </div>
        </div>
      </div>
    </AboutLayout>
  )
}
