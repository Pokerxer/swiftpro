import { ImageResponse } from "next/og";

// Share image for links on WhatsApp, LinkedIn, X and Facebook. Next.js adds the og:image and
// twitter:image tags to every page that doesn't set its own image.
export const alt = "Swift Professional Solutions Limited, ICT solutions for Nigerian businesses";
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
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #040919 0%, #0A1430 55%, #1a1450 100%)",
          color: "#E6F1FF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "linear-gradient(135deg, #14C3EE, #2A9FDB 45%, #7C5CFF)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 38,
              fontWeight: 800,
              color: "#041024",
            }}
          >
            ›
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>SwiftPro</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 24, letterSpacing: 4, color: "#14C3EE", textTransform: "uppercase" }}>
            Innovative ICT Solutions in Nigeria
          </div>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 980 }}>
            Empowering Businesses with ICT Solutions
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#8EA3C7" }}>
          <span>Software · Cybersecurity · Cloud · Infrastructure · IT Support</span>
          <span>Abuja, Nigeria</span>
        </div>
      </div>
    ),
    size
  );
}
