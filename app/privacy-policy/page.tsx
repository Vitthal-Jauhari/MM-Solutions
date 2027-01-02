import type { Metadata } from "next"
import Link from "next/link"
import LegalPageLayout from "@/components/legal-page-layout"

export const metadata: Metadata = {
  title: "Privacy Policy - MM Solutions",
  description: "How MM Solutions collects, uses, shares, and protects the details you share through this website.",
}

const LAST_UPDATED = "2 January 2027"

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout title="Privacy Policy" breadcrumb="Privacy Policy" lastUpdated={LAST_UPDATED}>
      <p className="text-base sm:text-lg">
        MM Solutions (&ldquo;we&rdquo;) respects your privacy. This policy explains what happens to the details you
        share through this website.
      </p>

      <section aria-labelledby="what-we-collect" className="space-y-3">
        <h2 id="what-we-collect" className="text-xl font-semibold text-[#033097]">
          What we collect
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Your name, email address and phone number</li>
          <li>
            If you give them: company name, company address, number of employees, certification needed and your message
          </li>
          <li>The form you used, and the date and time</li>
          <li>
            Your IP address when you submit a form (stored in our database to limit repeated submissions and prevent
            spam), plus technical data such as your browser that our service providers may process to run and protect
            the website
          </li>
          <li>
            Cookies and similar identifiers set by Google to measure site visits and ad conversions
          </li>
        </ul>
        <p className="rounded-md border border-blue-200 bg-blue-50 p-4 text-sm text-gray-700">
          Please do not send bank, card or government identity details through our forms.
        </p>
      </section>

      <section aria-labelledby="why-we-collect" className="space-y-3">
        <h2 id="why-we-collect" className="text-xl font-semibold text-[#033097]">
          Why we collect it
        </h2>
        <p>
          We use your details to reply to your enquiry, prepare a quote and provide the services you ask for. By
          submitting a form, you agree that we may contact you about your enquiry. We do not send marketing messages
          unless you agree to them.
        </p>
      </section>

      <section aria-labelledby="who-we-share-with" className="space-y-3">
        <h2 id="who-we-share-with" className="text-xl font-semibold text-[#033097]">
          Who we share it with
        </h2>
        <p>We do not sell or rent your personal information. These services help us run the website:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Vercel, which hosts the website</li>
          <li>Supabase, which stores enquiries</li>
          <li>Cloudflare Turnstile, which checks that a form is not being sent by a bot</li>
          <li>Resend, which sends us email alerts when you submit an enquiry</li>
          <li>Google Maps, shown on our contact page</li>
          <li>
            Google (Tag Manager and Google Ads), which uses cookies for ad conversion tracking when you submit an
            enquiry
          </li>
        </ul>
        <p>
          They may process data outside India. We may share your details with a certification body when this is needed
          for the certification you ask for. We may also disclose information when the law requires it.
        </p>
      </section>

      <section aria-labelledby="retention" className="space-y-3">
        <h2 id="retention" className="text-xl font-semibold text-[#033097]">
          How long we keep it
        </h2>
        <p>
          We keep enquiries for up to 12 months and then delete them, unless you become a client or the law requires us
          to keep them longer. IP addresses saved for spam and rate-limit protection are kept separately in our
          database until cleared; we do not use them for marketing.
        </p>
      </section>

      <section aria-labelledby="security" className="space-y-3">
        <h2 id="security" className="text-xl font-semibold text-[#033097]">
          Security
        </h2>
        <p>We take reasonable steps to protect your information. No website or storage system is completely secure.</p>
      </section>

      <section aria-labelledby="your-choices" className="space-y-3">
        <h2 id="your-choices" className="text-xl font-semibold text-[#033097]">
          Your choices
        </h2>
        <p>
          You can ask us to show, correct or delete your information, or to stop contacting you. You can withdraw your
          consent at any time. You can also block or delete Google cookies in your browser settings. Write to{" "}
          <a href="mailto:info@mmsolutions.co.in" className="font-medium text-[#033097] hover:underline break-all">
            info@mmsolutions.co.in
          </a>
          . If you are not satisfied with our reply, you may use any complaint process the law gives you.
        </p>
      </section>

      <section aria-labelledby="children" className="space-y-3">
        <h2 id="children" className="text-xl font-semibold text-[#033097]">
          Children
        </h2>
        <p>Our services are meant for businesses. We do not knowingly collect information from children.</p>
      </section>

      <section aria-labelledby="other-websites" className="space-y-3">
        <h2 id="other-websites" className="text-xl font-semibold text-[#033097]">
          Other websites
        </h2>
        <p>Our website may link to other websites. Their privacy practices are their own responsibility.</p>
      </section>

      <section aria-labelledby="changes" className="space-y-3">
        <h2 id="changes" className="text-xl font-semibold text-[#033097]">
          Changes
        </h2>
        <p>We may update this policy. The date at the top shows the latest version.</p>
      </section>

      <section aria-labelledby="contact-us" className="space-y-2 border-t border-gray-200 pt-6">
        <h2 id="contact-us" className="text-xl font-semibold text-[#033097]">
          Contact us
        </h2>
        <address className="not-italic space-y-1">
          <p>MM Solutions, 217, LSC, Jaina Tower-III, A1 Janakpuri, New Delhi-110058, India</p>
          <p>
            Email:{" "}
            <a href="mailto:info@mmsolutions.co.in" className="font-medium text-[#033097] hover:underline break-all">
              info@mmsolutions.co.in
            </a>
          </p>
          <p>
            Phone:{" "}
            <a href="tel:+919313001773" className="font-medium text-[#033097] hover:underline">
              +91 9313001773
            </a>
          </p>
        </address>
      </section>

      <p className="border-t border-gray-200 pt-6 text-sm text-gray-600">
        See also our{" "}
        <Link href="/disclaimer" className="font-medium text-[#033097] hover:underline">
          Disclaimer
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
