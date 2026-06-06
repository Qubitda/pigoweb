import { NextResponse } from "next/server"
import { sendContactEmail } from "@/lib/mail"
import { checkRateLimit } from "@/lib/rate-limit"
import {
  hasTurnstileSecret,
  isTurnstileRequired,
  verifyTurnstileToken,
} from "@/lib/turnstile"

type ContactPayload = {
  name?: string
  email?: string
  company?: string
  message?: string
  locale?: string
  website?: string
  turnstileToken?: string
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown"
  }
  return request.headers.get("x-real-ip") || "unknown"
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request)
    const rate = checkRateLimit(ip)

    if (!rate.allowed) {
      return NextResponse.json(
        { error: "RATE_LIMITED", retryAfter: rate.retryAfterSec },
        { status: 429 }
      )
    }

    const body = (await request.json()) as ContactPayload

    if (body.website?.trim()) {
      return NextResponse.json({ success: true })
    }

    if (isTurnstileRequired()) {
      if (!hasTurnstileSecret()) {
        return NextResponse.json(
          { error: "TURNSTILE_MISCONFIGURED" },
          { status: 503 }
        )
      }

      const turnstileToken = body.turnstileToken?.trim()
      if (!turnstileToken) {
        return NextResponse.json({ error: "TURNSTILE_REQUIRED" }, { status: 400 })
      }

      const verified = await verifyTurnstileToken(turnstileToken, ip)
      if (!verified) {
        return NextResponse.json({ error: "TURNSTILE_FAILED" }, { status: 400 })
      }
    }

    const name = body.name?.trim()
    const email = body.email?.trim()
    const company = body.company?.trim()
    const message = body.message?.trim()
    const locale = body.locale?.trim()

    if (!name || !email || !message) {
      return NextResponse.json({ error: "MISSING_FIELDS" }, { status: 400 })
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "INVALID_EMAIL" }, { status: 400 })
    }

    if (name.length > 200 || email.length > 320 || message.length > 5000) {
      return NextResponse.json({ error: "FIELD_TOO_LONG" }, { status: 400 })
    }

    await sendContactEmail({ name, email, company, message, locale })

    return NextResponse.json({ success: true })
  } catch (error) {
    if (error instanceof Error && error.message === "EMAIL_NOT_CONFIGURED") {
      return NextResponse.json({ error: "EMAIL_NOT_CONFIGURED" }, { status: 503 })
    }

    const smtpError = error as Error & { code?: string }
    if (smtpError.code === "EAUTH") {
      console.error("Contact form SMTP auth error:", error)
      return NextResponse.json({ error: "SMTP_AUTH_FAILED" }, { status: 503 })
    }

    console.error("Contact form error:", error)
    return NextResponse.json({ error: "SEND_FAILED" }, { status: 500 })
  }
}
