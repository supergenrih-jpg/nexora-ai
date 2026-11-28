import { ImageResponse } from "next/og";

export const alt = "NEXORA AI — Automate complexity. Scale exponentially.";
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
          backgroundColor: "#000",
          backgroundImage:
            "radial-gradient(circle at 0% 100%, rgba(25,227,255,0.4), transparent 55%), radial-gradient(circle at 15% 0%, rgba(255,43,214,0.4), transparent 50%)",
          color: "#fff",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            padding: "8px 18px",
            border: "2px solid rgba(25,227,255,0.7)",
            borderRadius: 10,
            fontSize: 22,
            letterSpacing: 4,
            color: "#d9f7ff",
          }}
        >
          AI SOLUTIONS FOR BUSINESS
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 36, fontSize: 80, fontWeight: 700, lineHeight: 1.05 }}>
          <span>Automate complexity.</span>
          <span>Scale exponentially.</span>
        </div>
        <div style={{ display: "flex", marginTop: 36, fontSize: 30, color: "#8d96ae" }}>
          NEXORA AI: a live showcase of AI assistants and automation, built by AI Studio
        </div>
      </div>
    ),
    size,
  );
}
