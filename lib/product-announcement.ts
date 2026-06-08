const FLIGHT_BO_DISMISS_KEY = "pigomass-flight-bo-dismissed"

export function isFlightBackOfficeAnnouncementEnabled() {
  return process.env.NEXT_PUBLIC_FLIGHT_BO_ANNOUNCEMENT !== "false"
}

export function isFlightBackOfficeAnnouncementDismissed() {
  if (typeof window === "undefined") return false
  return sessionStorage.getItem(FLIGHT_BO_DISMISS_KEY) === "1"
}

export function dismissFlightBackOfficeAnnouncement() {
  if (typeof window === "undefined") return
  sessionStorage.setItem(FLIGHT_BO_DISMISS_KEY, "1")
}
