import { ImageResponse } from "next/og";

export const alt = "MKARR TECH — Smart Technology. Reliable Solutions.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#101C35",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(37,99,235,0.35), transparent 50%), radial-gradient(circle at 10% 90%, rgba(6,182,212,0.25), transparent 45%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 18,
              backgroundColor: "#101C35",
              border: "2px solid rgba(255,255,255,0.15)",
            }}
          >
            <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
              <path
                d="M10 33V16.5C10 16.2239 10.2239 16 10.5 16H13.2C13.3657 16 13.5214 16.0804 13.6172 16.2156L23.5 30.1C23.7449 30.4464 24.2551 30.4464 24.5 30.1L34.3828 16.2156C34.4786 16.0804 34.6343 16 34.8 16H37.5C37.7761 16 38 16.2239 38 16.5V33"
                stroke="#F8FAFC"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M17 33V23.8L23.4 30.5" stroke="#06B6D4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M31 33V23.8L24.6 30.5" stroke="#06B6D4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="24" cy="30.3" r="2.4" fill="#06B6D4" />
            </svg>
          </div>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 800, color: "#F8FAFC" }}>
            MKARR<span style={{ color: "#2563EB" }}>TECH</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 56,
            fontSize: 56,
            fontWeight: 800,
            color: "#F8FAFC",
            lineHeight: 1.15,
            maxWidth: 950,
          }}
        >
          Technology That Moves Your Business Forward
        </div>

        <div style={{ display: "flex", marginTop: 28, fontSize: 26, color: "rgba(248,250,252,0.7)" }}>
          Smart Technology. Reliable Solutions.
        </div>
      </div>
    ),
    { ...size }
  );
}
