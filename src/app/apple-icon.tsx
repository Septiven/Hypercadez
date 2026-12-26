import { ImageResponse } from "next/og";

import { svgDataUri } from "@/lib/svg-data-uri";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const mark = await svgDataUri("src/app/icon.svg");
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        background: "#0a0a0a",
      }}
    >
      <img src={mark} alt="" width={144} height={144} />
    </div>,
    size,
  );
}
