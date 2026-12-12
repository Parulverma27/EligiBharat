import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt =
  "EligiBharat — Transparent Indian Government Scheme Eligibility Assistant";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #0F2749 0%, #132F5B 55%, #1E3A8A 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top eyebrow badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: "9999px",
              background: "rgba(251, 191, 36, 0.16)",
              border: "1px solid rgba(251, 191, 36, 0.45)",
              color: "#FCD34D",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            Open-Source Civic-Tech • Not an Official Government Portal
          </div>
        </div>

        {/* Center Brand & Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontSize: "76px",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
            }}
          >
            <span style={{ color: "#FFFFFF" }}>Eligi</span>
            <span style={{ color: "#FB923C" }}>Bharat</span>
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#E2E8F0",
              maxWidth: "960px",
              lineHeight: 1.3,
            }}
          >
            Find Your Government Schemes, With Complete Transparency
          </div>
        </div>

        {/* Bottom Feature Pills */}
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          {[
            "30 Verified Schemes",
            "Deterministic Rule Engine",
            "English & Hindi",
            "Source Linked to myscheme.gov.in",
          ].map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                padding: "12px 22px",
                borderRadius: "9999px",
                background: "rgba(255, 255, 255, 0.12)",
                border: "1px solid rgba(255, 255, 255, 0.24)",
                color: "#F8FAFC",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
