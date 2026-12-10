import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Infinity Fencing NW: veteran-owned fence contractor in Kitsap County. Nice fences. Nice people.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [logo, photo] = await Promise.all([
    readFile(join(process.cwd(), "public/brand/logo-white.png")),
    readFile(join(process.cwd(), "public/brand/og-photo.jpg")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#1d3a2b" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px", width: "56%", color: "white" }}>
          <img src={logoSrc} width={300} height={171} alt="" />
          <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.05, marginTop: 36 }}>Kitsap County&apos;s fence contractor</div>
          <div style={{ fontSize: 28, marginTop: 20, color: "#e9b98d" }}>Nice fences. Nice people.</div>
          <div style={{ fontSize: 22, marginTop: 28, color: "rgba(255,255,255,0.8)" }}>Veteran owned · Licensed &amp; insured · 360.200.1005</div>
        </div>
        <div style={{ display: "flex", width: "44%", height: "100%" }}>
          <img src={photoSrc} width={528} height={630} alt="" style={{ objectFit: "cover", width: "100%", height: "100%" }} />
        </div>
      </div>
    ),
    size,
  );
}
