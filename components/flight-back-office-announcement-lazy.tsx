"use client"

import dynamic from "next/dynamic"

const FlightBackOfficeAnnouncement = dynamic(
  () =>
    import("@/components/flight-back-office-announcement").then(
      (m) => m.FlightBackOfficeAnnouncement
    ),
  { ssr: false }
)

export function FlightBackOfficeAnnouncementLazy() {
  return <FlightBackOfficeAnnouncement />
}
