import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolioData";

export const alt = `${portfolioData.name}, ${portfolioData.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const COLORS = {
  background: "#0a0c10",
  card: "#12151f",
  border: "#212636",
  foreground: "#f1f3f5",
  muted: "#8e9aa8",
  primary: "#e9c46a",
};

export default function Image() {
  const stack = ["Node.js", "NestJS", "React", "Python", "RAG"];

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
          background: COLORS.background,
          color: COLORS.foreground,
          backgroundImage: `radial-gradient(${COLORS.border} 1.5px, transparent 1.5px)`,
          backgroundSize: "28px 28px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 14, height: 14, background: COLORS.primary }} />
          <div style={{ fontSize: 22, letterSpacing: 6, color: COLORS.primary, textTransform: "uppercase" }}>
            {`${portfolioData.title} · Chennai, India`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>{portfolioData.name}</div>
          <div style={{ fontSize: 32, color: COLORS.muted, lineHeight: 1.4, maxWidth: 940 }}>
            Designing and shipping production-grade software: scalable APIs and microservices, real-time and event-driven systems, and AI features powered by LLMs and RAG.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `1px solid ${COLORS.border}`,
            paddingTop: 28,
          }}
        >
          <div style={{ display: "flex", gap: 14 }}>
            {stack.map((item) => (
              <div
                key={item}
                style={{
                  fontSize: 22,
                  color: COLORS.foreground,
                  border: `1px solid ${COLORS.border}`,
                  background: COLORS.card,
                  padding: "8px 16px",
                }}
              >
                {item}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 22, color: COLORS.muted }}>{portfolioData.siteUrl.replace("https://", "")}</div>
        </div>
      </div>
    ),
    size
  );
}
