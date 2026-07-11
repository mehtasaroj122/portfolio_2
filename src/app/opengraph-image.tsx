import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = "Saroj Mehta — Android & Web Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#08090D",
        color: "#F5F0E8",
        padding: "72px",
        fontFamily: "Inter, Arial, sans-serif",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "18px",
              background: "#7C5CFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 800,
            }}
          >
            SM
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <div style={{ fontSize: "30px", fontWeight: 700 }}>{profile.shortName}</div>
            <div style={{ fontSize: "18px", color: "#B8BAC4" }}>{profile.location}</div>
          </div>
        </div>
        <div
          style={{
            border: "1px solid rgba(255,255,255,.16)",
            borderRadius: "999px",
            padding: "12px 18px",
            color: "#B8BAC4",
            fontSize: "18px",
          }}
        >
          Portfolio
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
        <div style={{ color: "#7C5CFF", fontSize: "30px", fontWeight: 700 }}>{profile.role}</div>
        <div style={{ fontSize: "76px", lineHeight: 0.95, letterSpacing: "-2px", fontWeight: 800 }}>
          Building web, mobile, and library systems.
        </div>
        <div style={{ maxWidth: "860px", color: "#B8BAC4", fontSize: "26px", lineHeight: 1.35 }}>
          Responsive websites, Android interfaces, Laravel systems, and practical database-backed
          applications.
        </div>
      </div>
    </div>,
    size,
  );
}
