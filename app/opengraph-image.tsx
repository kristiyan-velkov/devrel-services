import { ImageResponse } from "next/og";
import {
  formatContentSocialReachHeadline,
  formatEur,
  meta,
  quotes,
} from "@/data/proposal";

export const alt = meta.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const growth = quotes.growth;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#f6f8fc",
        color: "#141820",
        padding: "64px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 22,
          letterSpacing: 3,
        }}
      >
        <span>BULGARITECH EOOD</span>
        <span style={{ color: "#0c3d8f" }}>DEVREL PROPOSAL · ROCKETRIDE</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ fontSize: 28, color: "#0c3d8f", letterSpacing: 2 }}>
          DEVREL PARTNERSHIP
        </div>
        <div
          style={{
            fontSize: 68,
            lineHeight: 1.02,
            fontWeight: 650,
            maxWidth: 980,
          }}
        >
          {`Reach ${formatContentSocialReachHeadline()} engineers — stages, newsletter, repos.`}
        </div>
      </div>
      <div style={{ display: "flex", gap: 18, fontSize: 26 }}>
        <span>12-month term</span>
        <span style={{ color: "#0c3d8f" }}>
          Plan 2 Growth · {formatEur(growth.monthly)}/month · save{" "}
          {growth.savingPct}%
        </span>
      </div>
    </div>,
    { ...size },
  );
}
