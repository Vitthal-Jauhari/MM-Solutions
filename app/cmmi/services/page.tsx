import type { Metadata } from "next"
import Link from "next/link"
import AboutLayout from "@/components/about-layout"

export const metadata: Metadata = {
  title: "CMMI-SVC IT Services Consulting | MM Solutions",
  description:
    "CMMI V3.0 Services (SVC) consulting for managed IT, MSP, BPO/KPO, support, and cloud-operations teams. Strengthen SLA reliability, continuity, and delivery maturity.",
  openGraph: {
    title: "CMMI-SVC IT Services Consulting | MM Solutions",
    description:
      "CMMI V3.0 Services (SVC) consulting for managed IT, MSP, BPO/KPO, support, and cloud-operations teams. Strengthen SLA reliability, continuity, and delivery maturity.",
    url: "/cmmi/services",
    siteName: "MM Solutions",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "CMMI-SVC IT Services Consulting | MM Solutions",
    description:
      "CMMI V3.0 Services (SVC) consulting for managed IT, MSP, BPO/KPO, support, and cloud-operations teams. Strengthen SLA reliability, continuity, and delivery maturity.",
  },
}

export default function CmmiServicesPage() {
  return (
    <AboutLayout
      title="CMMI for Services (SVC)"
      breadcrumb="CMMI-SVC"
      certificationType="CMMI-SVC"
    >
      <div className="max-w-[65ch]">
        <h3 className="text-2xl font-bold tracking-tight text-[#033097] mb-3">
          Overview of CMMI-SVC (V3.0)
        </h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          The <strong className="font-semibold text-gray-900">Services (SVC)</strong> domain of CMMI V3.0 helps
          service-oriented organizations establish, deliver, manage, and continually improve reliable services. Rather
          than focusing on product engineering, SVC concentrates on predictable service levels, operational
          continuity, incident resolution, and customer satisfaction.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Organizations can target{" "}
          <Link href="/cmmi/level-3" className="text-[#033097] font-medium hover:underline">
            Maturity Level 3 (Defined)
          </Link>
          ,{" "}
          <Link href="/cmmi/level-5" className="text-[#033097] font-medium hover:underline">
            Maturity Level 5 (Optimizing)
          </Link>
          , or combine SVC with{" "}
          <Link href="/cmmi/development" className="text-[#033097] font-medium hover:underline">
            Development (DEV)
          </Link>{" "}
          when running both engineering and managed-operations teams under one umbrella.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">
          Core Service Management Focus Areas
        </h3>
        <ul className="list-disc pl-5 space-y-4 mb-4 text-gray-700 leading-relaxed marker:text-gray-400">
          <li>
            <strong className="font-semibold text-gray-900">Service Delivery Management:</strong> Operating day-to-day
            service requests, SLAs, customer communication, and performance reporting consistently.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Incident Resolution &amp; Prevention:</strong> Logging,
            triaging, escalating, resolving, and analyzing incidents to stop repeat disruptions.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Strategic Service Management:</strong> Aligning the
            service catalog, pricing, and delivery capabilities with evolving client demand.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Continuity &amp; Resilience:</strong> Planning, testing,
            and maintaining continuity arrangements so essential services recover quickly from outages.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Capacity &amp; Availability Management:</strong> Tracking
            workload demand and resource utilization to protect SLA targets as client volume grows.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Risk, Quality &amp; Governance:</strong> Monitoring
            service compliance, managing supplier dependencies, and feeding operational metrics into continual
            improvement.
          </li>
        </ul>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">
          Ideal Industries &amp; Service Teams
        </h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          CMMI-SVC is widely adopted by Managed Service Providers (MSPs), application support and maintenance (AMS)
          teams, BPO/KPO centers, cloud and DevOps operations groups, SOC/NOC teams, IT helpdesks, telecom service
          providers, facilities/field-service firms, and consulting organizations.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">
          Aligning CMMI-SVC with ISO/IEC 20000-1 &amp; ISO 27001
        </h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Many service providers align CMMI-SVC with{" "}
          <Link href="/iso-certificates/iso-20000" className="text-[#033097] font-medium hover:underline">
            ISO/IEC 20000-1
          </Link>{" "}
          (IT Service Management) and{" "}
          <Link href="/iso-certificates/iso-27001" className="text-[#033097] font-medium hover:underline">
            ISO/IEC 27001
          </Link>{" "}
          (Information Security). Because ticketing systems, SLA dashboards, change approvals, and root-cause logs
          serve all three frameworks, an integrated approach cuts down duplicate administration.
        </p>

        <h3 className="text-xl font-semibold tracking-tight text-[#033097] border-t border-gray-200 pt-8 mt-12 mb-3">
          Common Questions
        </h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">
              Can we appraise CMMI-DEV and CMMI-SVC together?
            </h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yes. CMMI V3.0 is built on a unified multi-domain architecture, allowing organizations that both build
              software and run managed support/operations to adopt DEV and SVC in a single coordinated roadmap.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900 mb-1">
              Is CMMI-SVC useful if we already use ITIL processes?
            </h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yes. ITIL practices for incident, problem, change, and service-level management map cleanly to
              CMMI-SVC, making readiness faster while adding formal maturity benchmarking and stronger measurement
              discipline.
            </p>
          </div>
        </div>
      </div>
    </AboutLayout>
  )
}
