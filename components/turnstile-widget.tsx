"use client"

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react"
import Script from "next/script"

type TurnstileFieldProps = {
  siteKey: string
  language: string
}

export type TurnstileHandle = {
  run: () => Promise<string>
  reset: () => void
}

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string
      callback: (token: string) => void
      "expired-callback"?: () => void
      "error-callback"?: () => void
      theme?: "light" | "dark" | "auto"
      size?: "normal" | "compact" | "flexible" | "invisible"
      appearance?: "always" | "execute" | "interaction-only"
      language?: string
    }
  ) => string
  execute: (widgetId: string) => void
  reset: (widgetId: string) => void
  remove: (widgetId: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

const RUN_TIMEOUT_MS = 15_000

export const TurnstileField = forwardRef<TurnstileHandle, TurnstileFieldProps>(
  function TurnstileField({ siteKey, language }, ref) {
    const containerRef = useRef<HTMLDivElement>(null)
    const widgetIdRef = useRef<string | null>(null)
    const pendingRef = useRef<{
      resolve: (token: string) => void
      reject: () => void
    } | null>(null)
    const [scriptReady, setScriptReady] = useState(false)

    const clearPending = useCallback((reject = true) => {
      if (pendingRef.current) {
        if (reject) pendingRef.current.reject()
        pendingRef.current = null
      }
    }, [])

    const cleanup = useCallback(() => {
      clearPending()
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current)
        widgetIdRef.current = null
      }
    }, [clearPending])

    const handleVerify = useCallback((token: string) => {
      pendingRef.current?.resolve(token)
      pendingRef.current = null
    }, [])

    const handleExpire = useCallback(() => {
      clearPending()
    }, [clearPending])

    const handleError = useCallback(() => {
      clearPending()
    }, [clearPending])

    const renderWidget = useCallback(() => {
      if (!containerRef.current || !window.turnstile || !siteKey) return

      cleanup()
      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        callback: handleVerify,
        "expired-callback": handleExpire,
        "error-callback": handleError,
        theme: "auto",
        size: "invisible",
        appearance: "interaction-only",
        language,
      })
    }, [cleanup, handleError, handleExpire, handleVerify, language, siteKey])

    useImperativeHandle(
      ref,
      () => ({
        run: () =>
          new Promise<string>((resolve, reject) => {
            if (!window.turnstile || !widgetIdRef.current) {
              reject()
              return
            }

            clearPending()
            const timeout = window.setTimeout(() => {
              clearPending()
              reject()
            }, RUN_TIMEOUT_MS)

            pendingRef.current = {
              resolve: (token) => {
                window.clearTimeout(timeout)
                resolve(token)
              },
              reject: () => {
                window.clearTimeout(timeout)
                reject()
              },
            }

            window.turnstile.execute(widgetIdRef.current)
          }),
        reset: () => {
          clearPending(false)
          if (widgetIdRef.current && window.turnstile) {
            window.turnstile.reset(widgetIdRef.current)
          }
        },
      }),
      [clearPending]
    )

    useEffect(() => {
      if (window.turnstile) {
        requestAnimationFrame(() => setScriptReady(true))
      }
      return cleanup
    }, [cleanup])

    useEffect(() => {
      if (scriptReady) renderWidget()
    }, [scriptReady, renderWidget])

    return (
      <>
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onLoad={() => setScriptReady(true)}
        />
        <div
          ref={containerRef}
          className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0"
          aria-hidden="true"
        />
      </>
    )
  }
)
