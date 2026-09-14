import satori from "satori";
import sharp from "sharp";
import { fontData, experimental_getFontFileURL } from "astro:assets";
import { getFontPathByWeight } from "./getFontPathByWeight";
import config from "@/config";

/**
 * Render a 1200×630 Open Graph card in the site's editorial style:
 * warm paper, a mono eyebrow, a serif title, and the site name at the foot.
 */
export async function renderOgImage(
  { eyebrow, title, footer }: { eyebrow: string; title: string; footer: string },
  requestUrl: URL
): Promise<Buffer> {
  const serif = getFontPathByWeight(fontData["--font-newsreader"], 500);
  const mono = getFontPathByWeight(fontData["--font-ibm-plex-mono"], 400);
  if (serif === undefined || mono === undefined) {
    throw new Error("Cannot find the font path.");
  }

  const [serifData, monoData] = await Promise.all([
    fetch(experimental_getFontFileURL(serif, requestUrl)).then(r =>
      r.arrayBuffer()
    ),
    fetch(experimental_getFontFileURL(mono, requestUrl)).then(r =>
      r.arrayBuffer()
    ),
  ]);

  const titleSize = title.length > 70 ? 52 : title.length > 40 ? 60 : 68;

  const svg = await satori(
    {
      type: "div",
      props: {
        style: {
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#f6f2ea",
          color: "#1f1b16",
          padding: "44px",
        },
        children: {
          type: "div",
          props: {
            style: {
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              width: "100%",
              height: "100%",
              border: "1.5px solid #d9d0c2",
              background: "#fffdf9",
              padding: "48px 56px",
            },
            children: [
              {
                type: "div",
                props: {
                  style: {
                    fontFamily: "IBM Plex Mono",
                    fontSize: 20,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "#8a3a2a",
                  },
                  children: eyebrow,
                },
              },
              {
                type: "div",
                props: {
                  style: {
                    fontFamily: "Newsreader",
                    fontWeight: 500,
                    fontSize: titleSize,
                    lineHeight: 1.1,
                    letterSpacing: "-0.015em",
                    maxHeight: "72%",
                    overflow: "hidden",
                    display: "flex",
                  },
                  children: title,
                },
              },
              {
                type: "div",
                props: {
                  style: {
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "IBM Plex Mono",
                    fontSize: 20,
                    color: "#7a6f63",
                  },
                  children: [
                    { type: "span", props: { children: footer } },
                    {
                      type: "span",
                      props: { children: new URL(config.site.url).hostname },
                    },
                  ],
                },
              },
            ],
          },
        },
      },
    },
    {
      width: 1200,
      height: 630,
      embedFont: true,
      fonts: [
        { name: "Newsreader", data: serifData, weight: 500, style: "normal" },
        { name: "IBM Plex Mono", data: monoData, weight: 400, style: "normal" },
      ],
    }
  );

  return sharp(Buffer.from(svg)).png().toBuffer();
}
