import { ImageResponse } from "next/og";

export const alt = "Daniel Ayele, full-stack software engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The picture shown when the site is shared on LinkedIn, Telegram or Slack.
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "linear-gradient(120deg,#0a0d15,#0d1424 70%,#14203a)",
        color: "#f2f3f7",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 16,
            border: "2px solid #424b5d",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#a6f36b",
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          DA
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, fontWeight: 700 }}>Daniel Ayele</div>
          <div style={{ fontSize: 22, color: "#929aaa" }}>Full-stack software engineer · Addis Ababa, UTC+3</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 700, lineHeight: 1.05, letterSpacing: -4 }}>
        <div>I ship whole systems,</div>
        <div style={{ color: "#a6f36b" }}>from schema to screen.</div>
      </div>
      <div style={{ display: "flex", fontSize: 26, color: "#aeb7c7" }}>
        Banking, hospital and clinic software · React, ASP.NET Core, Node.js, PostgreSQL
      </div>
    </div>,
    size,
  );
}
