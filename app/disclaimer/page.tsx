import type { Metadata } from "next"
import Link from "next/link"
import LegalPageLayout from "@/components/legal-page-layout"

export const metadata: Metadata = {
  title: "Disclaimer - MM Solutions",
  description: "General information, role, trademark notices, and limitation of liability for the MM Solutions website.",
}

const LAST_UPDATED = "27 December 2026"

export default function DisclaimerPage() {
  return (
    <LegalPageLayout title="Disclaimer" breadcrumb="Disclaimer" lastUpdated={LAST_UPDATED}>
      <section aria-labelledby="general-information" className="space-y-3">
        <h2 id="general-information" className="text-xl font-semibold text-[#033097]">
          General information
        </h2>
        <p>
          The content on this website is for general information. It is not legal or professional advice. Check what
          applies to your business before acting on it.
        </p>
      </section>

      <section aria-labelledby="our-role" className="space-y-3">
        <h2 id="our-role" className="text-xl font-semibold text-[#033097]">
          Our role
        </h2>
        <p>
          MM Solutions provides certification consulting and training. Certificates are issued by independent
          certification bodies.
        </p>
      </section>

      <section aria-labelledby="no-guarantee" className="space-y-3">
        <h2 id="no-guarantee" className="text-xl font-semibold text-[#033097]">
          No guarantee of certification
        </h2>
        <p>
          Submitting an enquiry or using our services does not guarantee certification. The decision depends on an audit
          and on whether the requirements are met. Timelines and prices are confirmed only in a written quote or
          agreement.
        </p>
      </section>

      <section aria-labelledby="standards-and-trademarks" className="space-y-3">
        <h2 id="standards-and-trademarks" className="text-xl font-semibold text-[#033097]">
          Standards and trademarks
        </h2>
        <p>
          Standards are revised from time to time, so please confirm the current version. ISO, the International
          Organization for Standardization, does not itself issue certificates. Mentioning a standard or organisation
          does not mean it endorses us.
        </p>
      </section>

      <section aria-labelledby="accuracy-and-availability" className="space-y-3">
        <h2 id="accuracy-and-availability" className="text-xl font-semibold text-[#033097]">
          Accuracy and availability
        </h2>
        <p>
          We try to keep the website correct and available, but we do not promise that it is complete, current, error
          free or always online.
        </p>
      </section>

      <section aria-labelledby="external-links" className="space-y-3">
        <h2 id="external-links" className="text-xl font-semibold text-[#033097]">
          External links
        </h2>
        <p>We do not control other websites that we link to and are not responsible for their content.</p>
      </section>

      <section aria-labelledby="limit-of-liability" className="space-y-3">
        <h2 id="limit-of-liability" className="text-xl font-semibold text-[#033097]">
          Limit of liability
        </h2>
        <p>
          As far as the law allows, we are not liable for loss or damage that results from relying on this website or
          being unable to use it. This does not limit any liability that the law does not allow us to limit.
        </p>
      </section>

      <section aria-labelledby="governing-law" className="space-y-3">
        <h2 id="governing-law" className="text-xl font-semibold text-[#033097]">
          Governing law
        </h2>
        <p>The laws of India apply to this disclaimer. Courts in New Delhi have jurisdiction.</p>
      </section>

      <section aria-labelledby="contact-us" className="space-y-2 border-t border-gray-200 pt-6">
        <h2 id="contact-us" className="text-xl font-semibold text-[#033097]">
          Contact us
        </h2>
        <address className="not-italic space-y-1">
          <p>
            Email:{" "}
            <a href="mailto:info@mmsolutions.co.in" className="font-medium text-[#033097] hover:underline break-all">
              info@mmsolutions.co.in
            </a>
          </p>
          <p>
            Phone:{" "}
            <a href="tel:+918506070721" className="font-medium text-[#033097] hover:underline">
              +91 8506070721
            </a>
          </p>
        </address>
      </section>

      <p className="border-t border-gray-200 pt-6 text-sm text-gray-600">
        See also our{" "}
        <Link href="/privacy-policy" className="font-medium text-[#033097] hover:underline">
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link href="/about/policy" className="font-medium text-[#033097] hover:underline">
          Company Policy
        </Link>
        .
      </p>
    </LegalPageLayout>
  )
}
