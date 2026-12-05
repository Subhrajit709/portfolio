import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Subhrajit Sahoo, full-stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const portrait = await readFile(join(process.cwd(), "public/me/dither.png"));
  const src = `data:image/png;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#2261e9",
          color: "#fbfbf8",
          padding: "52px 60px",
          position: "relative",
        }}
      >
        {/* column lines */}
        {Array.from({ length: 13 }, (_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 50 + i * 91.6,
              width: 1,
              background: "rgba(251,251,248,0.1)",
            }}
          />
        ))}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={372} height={480} alt="" style={{ position: "absolute", right: 70, bottom: 0 }} />
        <div style={{ display: "flex", flexDirection: "column", fontSize: 34, lineHeight: 1.05, letterSpacing: -1 }}>
          <span style={{ fontWeight: 700 }}>Subhrajit Sahoo</span>
          <span>Full-stack developer</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 112, fontWeight: 700, lineHeight: 0.92, letterSpacing: -5 }}>
          <span>I build</span>
          <span>web apps that</span>
          <span style={{ fontWeight: 400 }}>work.</span>
        </div>
      </div>
    ),
    size,
  );
}
