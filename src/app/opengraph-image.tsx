import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}, ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The picture people see when the site is shared on LinkedIn, Slack or WhatsApp. */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 76,
        color: "#f3f4f6",
        backgroundColor: "#0c0d10",
        backgroundImage: "radial-gradient(circle at 92% 8%, rgba(58,99,245,0.5), rgba(12,13,16,0) 55%)",
      }}
    >
      <svg width="92" height="92" viewBox="0 0 32 32">
        <path d="M16 15.500 28 21.500 16 27.500 4 21.500Z" fill="none" stroke="#a1a7b3" strokeWidth="1.500" />
        <path d="M16 4.500 28 10.500 16 16.500 4 10.500Z" fill="#4f7cff" />
      </svg>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 104, letterSpacing: -4 }}>{site.name}</div>
        <div style={{ fontSize: 42, color: "#93aeff", marginTop: 14 }}>{site.title}</div>
        <div style={{ fontSize: 30, color: "#a1a7b3", marginTop: 26 }}>React.js, Next.js, Node.js, Python, Ruby on Rails</div>
      </div>
    </div>,
    size,
  );
}
