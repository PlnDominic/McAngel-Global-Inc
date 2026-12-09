import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "MicAngel Global Inc. Your items are in safe hands.";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#05070d", color: "#fff" }}>
      <div style={{ fontSize: 40, color: "#ff7a1a" }}>{site.name}</div>
      <div style={{ fontSize: 84, marginTop: 24 }}>{site.tagline}</div>
      <div style={{ fontSize: 34, marginTop: 32 }}>Air cargo and freight forwarding · Woodbridge, Ontario</div>
    </div>, size);
}
