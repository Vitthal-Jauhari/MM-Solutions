"use client"

import { useState, type FormEvent } from "react"
import type { EnquirySource } from "@/lib/enquiry-schema"

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

interface Options {
  /** How long the success message stays up. */
  successMs?: number
  /** Runs when the success message is done. */
  onDone?: () => void
}

export function useEnquiryForm(source: EnquirySource, { successMs = 5000, onDone }: Options = {}) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState("")
  // Captcha tokens work once, so a failed attempt needs a fresh widget.
  const [captchaKey, setCaptchaKey] = useState(0)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSubmitting) return

    const data = Object.fromEntries(new FormData(e.currentTarget))
    setError("")
    if (!data["cf-turnstile-response"]) {
      setError("Please complete the captcha.")
      return
    }

    setIsSubmitting(true)
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source }),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => null)
        throw new Error(body?.error)
      }
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({ event: "enquiry_submitted" })
      setIsSuccess(true)
      setTimeout(() => {
        onDone?.()
        // Let a closing popup fade out before the form comes back.
        setTimeout(() => setIsSuccess(false), onDone ? 300 : 0)
      }, successMs)
    } catch (err) {
      const message = err instanceof Error && !(err instanceof TypeError) ? err.message : ""
      setError(message || "We couldn't send your enquiry. Please try again or call +91 9313001773.")
      setCaptchaKey((key) => key + 1)
    } finally {
      setIsSubmitting(false)
    }
  }

  return { handleSubmit, isSubmitting, isSuccess, error, captchaKey }
}
