import { ImageResponse } from "next/og";

import { SITE } from "@/config/site";
import { svgDataUri } from "@/lib/svg-data-uri";

export const alt = SITE.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ShareImage() {
  const logo = await svgDataUri("public/logo.svg");
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        background: "#f7b801",
      }}
    >
      <img
        src={logo}
        alt=""
        width={1000}
        height={187}
        style={{ boxShadow: "18px 18px 0 #ffffff" }}
      />
    </div>,
    size,
  );
}
