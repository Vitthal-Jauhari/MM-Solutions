"use client"

import { useEffect, useRef, useState } from "react"

interface TurnstileApi {
  render: (container: HTMLElement, options: Record<string, unknown>) => string
  remove: (widgetId: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

let scriptPromise: Promise<TurnstileApi> | null = null

function loadTurnstile() {
  scriptPromise ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement("script")
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
    script.async = true
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile missing")))
    script.onerror = () => reject(new Error("Turnstile failed to load"))
    document.head.appendChild(script)
  }).catch((error) => {
    scriptPromise = null
    throw error
  })
  return scriptPromise
}

// Adds a hidden "cf-turnstile-response" input to the surrounding form.
export default function Turnstile() {
  const container = useRef<HTMLDivElement>(null)
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  const [failed, setFailed] = useState(!siteKey)

  useEffect(() => {
    if (!siteKey) return
    let widgetId: string | undefined
    let cancelled = false

    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !container.current) return
        widgetId = turnstile.render(container.current, { sitekey: siteKey, theme: "light" })
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })

    return () => {
      cancelled = true
      if (widgetId) window.turnstile?.remove(widgetId)
    }
  }, [siteKey])

  if (failed) {
    return (
      <p role="alert" className="text-sm font-medium">
        This form is unavailable right now. Please call +91 8506070721.
      </p>
    )
  }
  return <div ref={container} className="min-h-[65px]" />
}
