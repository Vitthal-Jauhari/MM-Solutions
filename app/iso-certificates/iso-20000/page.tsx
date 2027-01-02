import type { Metadata } from "next"
import Link from "next/link"
import AboutLayout from "@/components/about-layout"

export const metadata: Metadata = {
  title: "ISO 20000 Certification - MM Solutions",
  description:
    "Get ISO 20000 IT Service Management certification. Improve IT service delivery and customer satisfaction.",
}

export default function ISO20000Page() {
  return (
    <AboutLayout
      title="ISO 20000 Certification"
      breadcrumb="ISO 20000 Certification"
      pageId="WP712"
      lastUpdated="07 Jun, 2025, 01:30PM"
      certificationType="ISO 20000"
    >
      <div className="max-w-[65ch]">
        <h3 className="text-2xl font-bold tracking-tight text-[#033097] mb-3">Overview</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ISO/IEC 20000-1:2018 is the international standard for an IT Service Management System (SMS). It sets
          requirements for planning, establishing, implementing, operating, monitoring, reviewing, maintaining, and
          improving IT services so they consistently meet business and customer expectations.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          While frameworks such as ITIL offer best-practice guidance, ISO/IEC 20000-1 provides an auditable management
          system standard that lets service providers formally demonstrate consistent service quality, SLA discipline,
          and continual improvement to enterprise and public-sector clients.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Key Benefits</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>
            <strong className="font-semibold text-gray-900">Better service delivery and consistency:</strong> Standardized workflows
            for onboarding, fulfilling requests, and meeting Service Level Agreements (SLAs).
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Higher customer and user satisfaction:</strong> Fewer unplanned outages,
            clearer communication during incidents, and predictable response times.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Improved incident and change control:</strong> Structured triage,
            root-cause investigation, and tested changes reduce recurring disruptions.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Stronger competitive standing:</strong> Many IT, SaaS, BPO, and
            managed-service RFPs request ISO/IEC 20000-1 alongside ISO/IEC 27001.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Alignment with business goals:</strong> Service budgets, capacity, and
            supplier commitments tie directly to organizational priorities rather than reactive firefighting.
          </li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Key Service Management Processes</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          The 2018 edition follows the Annex SL structure and organizes operational service delivery across core
          interconnected areas:
        </p>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li><strong className="font-semibold text-gray-900">Service Portfolio &amp; Catalog Management:</strong> Defining services, owners, scope, and design/transition criteria.</li>
          <li><strong className="font-semibold text-gray-900">Service Level &amp; Relationship Management:</strong> Agreeing on SLAs, reviewing performance with customers, and handling complaints.</li>
          <li><strong className="font-semibold text-gray-900">Incident, Request &amp; Problem Management:</strong> Restoring service promptly, fulfilling routine requests, and eliminating underlying root causes.</li>
          <li><strong className="font-semibold text-gray-900">Change, Release &amp; Deployment Management:</strong> Assessing risk, obtaining approval, testing, and rolling out changes safely.</li>
          <li><strong className="font-semibold text-gray-900">Configuration Management (CMDB):</strong> Maintaining accurate records of infrastructure, software, and service dependencies.</li>
          <li><strong className="font-semibold text-gray-900">Capacity, Availability &amp; Continuity:</strong> Planning resources ahead of demand and testing service recovery plans.</li>
          <li><strong className="font-semibold text-gray-900">Supplier &amp; Information Security Management:</strong> Controlling third-party vendors, cloud providers, and service security expectations.</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Who Should Get Certified?</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          ISO/IEC 20000-1 is well suited for managed IT service providers (MSPs), cloud and hosting companies, software
          support teams, BPO/KPO centers, data centers, telecom operators, system integrators, and large internal IT
          departments supporting critical business operations.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Service providers looking for maturity benchmarking alongside ISO/IEC 20000-1 frequently pair it with{" "}
          <Link href="/cmmi" className="text-[#033097] font-medium hover:underline">
            CMMI V3.0
          </Link>{" "}
          — especially{" "}
          <Link href="/cmmi/services" className="text-[#033097] font-medium hover:underline">
            CMMI-SVC
          </Link>{" "}
          at{" "}
          <Link href="/cmmi/level-3" className="text-[#033097] font-medium hover:underline">
            Level 3
          </Link>
          .
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Documentation Typically Required</h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>SMS scope statement, service catalog, and service management policy</li>
          <li>Active SLAs, operational level agreements (OLAs), and supplier contracts</li>
          <li>Service management plan covering risks, resources, and reporting</li>
          <li>Incident, service request, problem, change, and release logs (typically from a ticketing tool)</li>
          <li>Configuration inventory / asset register and capacity/availability reports</li>
          <li>Service continuity test records, internal audit reports, and management review minutes</li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Certification &amp; Audit Process</h3>
        <ol className="list-decimal pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-500 marker:font-medium">
          <li><strong className="font-semibold text-gray-900">Scope Definition &amp; Gap Analysis:</strong> Confirming which IT services, locations, and teams sit in scope and comparing current workflows against ISO/IEC 20000-1:2018.</li>
          <li><strong className="font-semibold text-gray-900">Process Design &amp; Tool Alignment:</strong> Documenting policies and aligning service-desk tickets, change approvals, and SLA tracking with the standard.</li>
          <li><strong className="font-semibold text-gray-900">Operational Evidence &amp; Internal Audit:</strong> Operating the workflows to generate auditable ticket and SLA history, followed by internal audit and management review.</li>
          <li><strong className="font-semibold text-gray-900">Stage 1 &amp; Stage 2 Certification Audits:</strong> Document readiness review followed by detailed sampling of live tickets, changes, SLAs, and supplier controls.</li>
          <li><strong className="font-semibold text-gray-900">Ongoing Maintenance:</strong> Annual surveillance audits across a three-year certificate cycle with recertification before expiry.</li>
        </ol>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">Common Questions</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">How does ISO/IEC 20000-1 differ from ISO/IEC 27001?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              ISO/IEC 20000-1 focuses on how reliably IT services are delivered and managed against SLAs, whereas
              ISO/IEC 27001 focuses on protecting the confidentiality, integrity, and availability of information. Many IT
              companies hold both as an integrated system.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">Do we need to be ITIL certified first?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              No. ITIL is a helpful best-practice framework and aligns well with ISO/IEC 20000-1, but it is not a
              prerequisite for building or certifying an SMS.
            </p>
          </div>
        </div>
      </div>
    </AboutLayout>
  )
}
