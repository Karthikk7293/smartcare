import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Smart Care — Smart service. Better care.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(
    join(process.cwd(), "public/brand/smart-care-logo.png"),
  );
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#f3f7fd",
        color: "#192736",
        fontFamily: "sans-serif",
        alignItems: "center",
        padding: "50px",
        gap: 48,
      }}
    >
      <div
        style={{
          display: "flex",
          width: 380,
          height: 430,
          alignItems: "center",
          justifyContent: "center",
          background: "white",
          borderRadius: 26,
          border: "1px solid #dde5ef",
        }}
      >
        {/* ImageResponse embeds the unchanged, user-supplied logo. */}
        <img src={logoSrc} width={380} height={380} alt="Smart Care" />
      </div>
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div
          style={{
            display: "flex",
            fontSize: 17,
            color: "#1155aa",
            letterSpacing: 2,
          }}
        >
          HOME APPLIANCE REPAIR & SERVICE
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: -3,
            marginTop: 27,
          }}
        >
          Smart service.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: -3,
            color: "#1155aa",
          }}
        >
          Better care.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 26,
            color: "#637083",
            marginTop: 28,
          }}
        >
          For the appliances that make a home.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 18,
            color: "#1155aa",
            marginTop: 32,
          }}
        >
          REPAIR · SERVICE · INSTALLATION
        </div>
      </div>
      <div
        style={{
          display: "flex",
          position: "absolute",
          left: 0,
          bottom: 0,
          width: "100%",
          height: 13,
          background: "#1155aa",
        }}
      />
    </div>,
    size,
  );
}
