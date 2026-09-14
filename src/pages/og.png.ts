import type { APIRoute } from "astro";
import { renderOgImage } from "@/utils/renderOgImage";
import config from "@/config";

export const GET: APIRoute = async context => {
  const [siteName, siteEyebrow] = config.site.title.split(/\s+[—–-]\s+/, 2);

  const png = await renderOgImage(
    {
      eyebrow: siteEyebrow ?? "Research",
      title: siteName,
      footer: config.site.author,
    },
    context.url
  );

  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
