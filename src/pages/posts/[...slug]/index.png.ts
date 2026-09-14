import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { getPostSlug } from "@/utils/getPostPaths";
import { renderOgImage } from "@/utils/renderOgImage";
import config from "@/config";

export async function getStaticPaths() {
  if (!config.features.dynamicOgImage) {
    return [];
  }

  const posts = await getCollection("posts").then(p =>
    p.filter(({ data }) => !data.draft && !data.ogImage)
  );

  return posts.map(post => ({
    params: { slug: getPostSlug(post.id, post.filePath) },
    props: post,
  }));
}

const statusLabel: Record<string, string> = {
  "in-sample": "In-sample",
  validated: "Validated",
  "negative-result": "Negative result",
  finding: "Finding",
  study: "Study",
  infra: "Infrastructure",
};

export const GET: APIRoute = async ({ props, url }) => {
  if (!config.features.dynamicOgImage) {
    return new Response(null, { status: 404, statusText: "Not found" });
  }

  const { title, status, series, author } = props.data;
  const eyebrow = [
    status ? statusLabel[status] : "Research",
    series ? `${series.name} · Part ${series.part}` : null,
  ]
    .filter(Boolean)
    .join("  ·  ");

  const png = await renderOgImage({ eyebrow, title, footer: author }, url);

  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
