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
  const wrapper = useRef<HTMLDivElement>(null)
  const container = useRef<HTMLDivElement>(null)
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  const [failed, setFailed] = useState(!siteKey)
  const [size, setSize] = useState<"compact" | "flexible" | null>(null)

  useEffect(() => {
    const el = wrapper.current
    if (!siteKey || !el) return

    const updateSize = (width: number) => {
      if (width <= 0) return
      const next = width < 300 ? "compact" : "flexible"
      setSize((prev) => (prev === next ? prev : next))
    }

    updateSize(el.clientWidth)

    if (typeof ResizeObserver === "undefined") {
      const onResize = () => updateSize(el.clientWidth)
      window.addEventListener("resize", onResize)
      return () => window.removeEventListener("resize", onResize)
    }

    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? el.clientWidth
      updateSize(width)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [siteKey])

  useEffect(() => {
    if (!siteKey || !size) return
    let widgetId: string | undefined
    let cancelled = false

    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !container.current) return
        widgetId = turnstile.render(container.current, {
          sitekey: siteKey,
          theme: "light",
          size,
        })
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })

    return () => {
      cancelled = true
      if (widgetId) window.turnstile?.remove(widgetId)
    }
  }, [siteKey, size])

  if (failed) {
    return (
      <p role="alert" className="text-sm font-medium">
        This form is unavailable right now. Please call{" "}
        <a href="tel:+919313001773" className="underline">
          +91 9313001773
        </a>
        .
      </p>
    )
  }
  return (
    <div ref={wrapper} className="w-full min-w-0 max-w-full overflow-hidden">
      <div ref={container} className={size === "compact" ? "min-h-[140px]" : "min-h-[65px]"} />
    </div>
  )
}
