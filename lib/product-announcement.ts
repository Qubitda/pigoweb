export function isFlightBackOfficeAnnouncementEnabled() {
  return process.env.NEXT_PUBLIC_FLIGHT_BO_ANNOUNCEMENT !== "false"
}
