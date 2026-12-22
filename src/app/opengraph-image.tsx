import { ImageResponse } from "next/og";
import { profile } from "@/content/site";

export const alt = "Probir Ghosh — Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#0C0D0F",
        color: "#F3F0E8",
        padding: "72px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 22,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: "#A3A8AF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 56, height: 2, backgroundColor: "#FF5A36" }} />
          <span>Portfolio</span>
        </div>
        <span>2026</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: 24,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "#FF5A36",
          }}
        >
          {profile.role}
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: 148,
            lineHeight: 1,
            letterSpacing: "-0.03em",
          }}
        >
          Probir Ghosh
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          borderTop: "1px solid #2C3036",
          paddingTop: 28,
          fontSize: 22,
          color: "#A3A8AF",
        }}
      >
        <span>3+ years instructing at Programming Hero</span>
        <span style={{ color: "#F3F0E8" }}>github.com/probirghoshdev</span>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
