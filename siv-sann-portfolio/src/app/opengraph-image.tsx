import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const layers = ["#b57bff", "#22d3ee", "#5b8cff", "#2dd4bf"];

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#060913", color: "#eef3ff", padding: 80 }}>
        <div style={{ display: "flex", flexDirection: "column", width: 640 }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3 }}>{profile.name}</div>
          <div style={{ fontSize: 42, color: "#a3b0d0", marginTop: 12 }}>{profile.title}</div>
          <div style={{ fontSize: 28, color: "#2dd4bf", marginTop: 40 }}>{profile.availability}</div>
        </div>
        <svg width="400" height="440" viewBox="0 0 400 440">
          {[...layers].reverse().map((c, i) => {
            const y = 330 - i * 78;
            return <path key={c} d={`M200 ${y - 95}L390 ${y}L200 ${y + 95}L10 ${y}Z`} fill={c} fillOpacity="0.22" stroke={c} strokeWidth="3" />;
          })}
        </svg>
      </div>
    ),
    size,
  );
}
