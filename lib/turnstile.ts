export function getTurnstileSiteKey() {
  return process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || ""
}

/** Cloudflare documented test keys — show red "test only" banner in the widget. */
export function isTurnstileTestKey(siteKey?: string) {
  const key = siteKey || getTurnstileSiteKey()
  return key.startsWith("1x00000000000000000000")
}

/** Site key is set and not a Cloudflare test key. */
export function isTurnstileRequired() {
  const siteKey = getTurnstileSiteKey()
  return Boolean(siteKey && !isTurnstileTestKey(siteKey))
}

export function isTurnstileConfigured() {
  const siteKey = getTurnstileSiteKey()
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim()
  return Boolean(siteKey && secret && !isTurnstileTestKey(siteKey))
}

export function hasTurnstileSecret() {
  return Boolean(process.env.TURNSTILE_SECRET_KEY?.trim())
}

type TurnstileVerifyResponse = {
  success: boolean
}

export async function verifyTurnstileToken(
  token: string,
  ip?: string
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim()
  if (!secret || !isTurnstileConfigured()) return true

  const formData = new FormData()
  formData.append("secret", secret)
  formData.append("response", token)
  if (ip && ip !== "unknown") {
    formData.append("remoteip", ip)
  }

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    { method: "POST", body: formData }
  )

  if (!response.ok) return false

  const data = (await response.json()) as TurnstileVerifyResponse
  return data.success
}
