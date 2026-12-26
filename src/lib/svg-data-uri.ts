import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Loads an SVG so that generated images can draw it. The path starts at the project root. */
export async function svgDataUri(path: string): Promise<string> {
  const svg = await readFile(join(process.cwd(), path));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}
