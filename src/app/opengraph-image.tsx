import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.slogan}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function brandImage(file: string): Promise<string> {
  const data = await readFile(join(process.cwd(), "public/images/brand", file));
  return `data:image/png;base64,${data.toString("base64")}`;
}

/** Social share image, generated at build time with the official mark and wordmark. */
export default async function OpengraphImage() {
  const [mark, wordmark] = await Promise.all([brandImage("logo-mark.png"), brandImage("wordmark-white.png")]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        background: "linear-gradient(135deg, #04123a 0%, #071F5B 45%, #0866D9 100%)",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
        <img src={mark} width={84} height={84} alt="" />
        <img src={wordmark} width={275} height={60} alt="" />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div style={{ fontSize: "64px", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-2px", maxWidth: "1000px" }}>
          {siteConfig.slogan}
        </div>
        <div style={{ fontSize: "28px", color: "rgba(255,255,255,0.78)", maxWidth: "1000px" }}>
          POS · ERP · E-Commerce · Hotel · School Management · Custom Software
        </div>
      </div>
      <div style={{ fontSize: "24px", color: "#08B9F5" }}>{siteConfig.url.replace("https://", "")}</div>
    </div>,
    size,
  );
}
