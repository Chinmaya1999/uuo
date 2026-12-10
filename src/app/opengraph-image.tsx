import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "UUO Innovation — Innovation without boundaries";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const logo = await readFile(path.join(process.cwd(), "public/logos/uuo-logo.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#14161A", color: "#F7F3EC", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72 }}>
        <img src={src} width={300} height={Math.round((300 * 608) / 1836)} alt="" />
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 700, lineHeight: 1 }}>
          <span>We build what moves</span>
          <span>the world</span>
          <span style={{ color: "#F28C24" }}>forward.</span>
        </div>
      </div>
    ),
    size,
  );
}
