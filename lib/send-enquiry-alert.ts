import type { z } from "zod"
import type { enquirySchema } from "@/lib/enquiry-schema"

const DEFAULT_ALERT_EMAIL = "info@mmsolutions.co.in"
const DEFAULT_ALERT_FROM = "MM Solutions <noreply@contact.mmsolutions.co.in>"
const EMAIL_TIMEOUT_MS = 8_000

type EnquiryData = z.infer<typeof enquirySchema>

export async function sendEnquiryAlert(enquiry: EnquiryData): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) {
    console.warn("Enquiry email alert skipped: RESEND_API_KEY is not set")
    return
  }

  const from = process.env.ALERT_EMAIL_FROM?.trim() || DEFAULT_ALERT_FROM
  const recipients = (process.env.ALERT_EMAIL_TO ?? "")
    .split(",")
    .map((email) => email.trim())
    .filter(Boolean)
  const to = recipients.length > 0 ? recipients : [DEFAULT_ALERT_EMAIL]
  const safeName = enquiry.name.replace(/[\r\n]+/g, " ")

  const lines = [
    "A new enquiry was submitted on the MM Solutions website.",
    "",
    `Name: ${enquiry.name}`,
    `Phone: ${enquiry.phone}`,
    `Email: ${enquiry.email}`,
    `Source: ${enquiry.source}`,
  ]

  if (enquiry.company) lines.push(`Company: ${enquiry.company}`)
  if (enquiry.certification) lines.push(`Certification: ${enquiry.certification}`)
  if (enquiry.employees) lines.push(`Employees: ${enquiry.employees}`)
  if (enquiry.address) lines.push(`Address: ${enquiry.address}`)
  if (enquiry.message) lines.push("", "Message:", enquiry.message)

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: enquiry.email,
        subject: `New enquiry from ${safeName}`,
        text: lines.join("\n"),
      }),
      signal: AbortSignal.timeout(EMAIL_TIMEOUT_MS),
    })

    if (!res.ok) {
      throw new Error(`email service returned ${res.status}`)
    }
  } catch (error) {
    // Keep Supabase as the source of truth and never log enquiry details.
    console.error("Enquiry alert email failed:", error instanceof Error ? error.message : "unknown error")
  }
}
