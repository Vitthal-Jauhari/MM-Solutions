import { enquirySchema } from "@/lib/enquiry-schema"
import { isAllowed } from "@/lib/rate_limit"
import { sendEnquiryAlert } from "@/lib/send-enquiry-alert"

const MAX_BODY_LENGTH = 20_000
const TIMEOUT_MS = 8_000

const fail = (error: string, status: number) => Response.json({ error }, { status })

async function passesCaptcha(token: string, secret: string) {
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  const result = await res.json()
  return result.success === true
}

export async function POST(req: Request) {
  const { SUPABASE_URL, SUPABASE_SECRET_KEY, TURNSTILE_SECRET_KEY } = process.env
  if (!SUPABASE_URL || !SUPABASE_SECRET_KEY || !TURNSTILE_SECRET_KEY) {
    console.error("Enquiry not saved: missing environment variables")
    return fail("We couldn't save your enquiry. Please call us instead.", 503)
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown"
  if (!await isAllowed(ip)) return fail("Too many attempts. Please try again later.", 429)

  const text = await req.text()
  if (text.length > MAX_BODY_LENGTH) return fail("Your message is too long.", 413)

  let body: Record<string, unknown> | null = null
  try {
    body = JSON.parse(text)
  } catch {
    // Handled by the validation below.
  }

  const parsed = enquirySchema.safeParse(body)
  if (!parsed.success) {
    const field = parsed.error.issues[0]?.path[0]
    return fail(field ? `Please check the ${field} field.` : "Please check your details.", 400)
  }

  const token = body?.["cf-turnstile-response"]
  if (typeof token !== "string" || !token) return fail("Please complete the captcha.", 400)

  try {
    if (!(await passesCaptcha(token, TURNSTILE_SECRET_KEY))) {
      return fail("The captcha check failed. Please try again.", 403)
    }

    const headers: Record<string, string> = {
      apikey: SUPABASE_SECRET_KEY,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    }
    // Older service_role keys are JWTs and also need the Authorization header.
    if (SUPABASE_SECRET_KEY.startsWith("eyJ")) headers.Authorization = `Bearer ${SUPABASE_SECRET_KEY}`

    const saved = await fetch(new URL("/rest/v1/enquiries", SUPABASE_URL), {
      method: "POST",
      headers,
      body: JSON.stringify(parsed.data),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (!saved.ok) throw new Error(`database returned ${saved.status}`)

    await sendEnquiryAlert(parsed.data)

    return Response.json({ ok: true }, { status: 201 })
  } catch (error) {
    // Never log the enquiry itself: it holds personal data.
    console.error("Enquiry not saved:", error instanceof Error ? error.message : "unknown error")
    return fail("We couldn't save your enquiry. Please try again or call us.", 502)
  }
}
