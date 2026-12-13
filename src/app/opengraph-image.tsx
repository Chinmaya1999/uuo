import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "UUO Innovation — Innovation without boundaries";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const dataUrl = async (file: string, type: string) => `data:${type};base64,${(await readFile(path.join(process.cwd(), "public", file))).toString("base64")}`;

export default async function OG() {
  const [bg, logo] = await Promise.all([dataUrl("images/universe/home.jpg", "image/jpeg"), dataUrl("logos/uuo-logo.png", "image/png")]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#080B0E", color: "#FFFFFF" }}>
        <img src={bg} width={1200} height={795} alt="" style={{ position: "absolute", top: -80, left: 0 }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72 }}>
          <img src={logo} width={240} height={Math.round((240 * 608) / 1836)} alt="" />
          <div style={{ display: "flex", flexDirection: "column", fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>
            <span>We build what moves</span>
            <span>business forward.</span>
            <span style={{ color: "#FF8C00" }}>Ideas into reality.</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
