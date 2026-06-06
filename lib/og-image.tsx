import { ImageResponse } from "next/og"

export const ogImageSize = { width: 1200, height: 630 }
export const ogImageContentType = "image/png"

export function renderOgImage(title: string, description: string, eyebrow?: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0f172a 100%)",
          color: "#fafafa",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: eyebrow ? "24px" : "32px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "12px",
              background: "#22d3ee",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 800,
              color: "#0a0a0a",
            }}
          >
            P
          </div>
          <span style={{ fontSize: "48px", fontWeight: 800, letterSpacing: "-0.02em" }}>
            PIGOMASS
          </span>
        </div>
        {eyebrow ? (
          <div
            style={{
              fontSize: "22px",
              fontWeight: 600,
              color: "#22d3ee",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: "16px",
            }}
          >
            {eyebrow}
          </div>
        ) : null}
        <div
          style={{
            fontSize: "48px",
            fontWeight: 700,
            lineHeight: 1.15,
            maxWidth: "980px",
            letterSpacing: "-0.02em",
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: "24px",
            fontSize: "26px",
            color: "#a1a1aa",
            maxWidth: "920px",
            lineHeight: 1.4,
          }}
        >
          {description}
        </div>
      </div>
    ),
    { ...ogImageSize }
  )
}
