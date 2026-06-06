export const COOKIE_CONSENT_KEY = "pigomass-cookie-consent"
export const COOKIE_CONSENT_EVENT = "cookie-consent-change"

export type CookieConsentValue = "essential" | "all"

export function getStoredConsent(): CookieConsentValue | null {
  if (typeof window === "undefined") return null
  const value = localStorage.getItem(COOKIE_CONSENT_KEY)
  if (value === "essential" || value === "all") return value
  return null
}

export function setStoredConsent(value: CookieConsentValue) {
  localStorage.setItem(COOKIE_CONSENT_KEY, value)
  window.dispatchEvent(
    new CustomEvent<CookieConsentValue>(COOKIE_CONSENT_EVENT, { detail: value })
  )
}

export function hasAnalyticsConsent(): boolean {
  return getStoredConsent() === "all"
}
