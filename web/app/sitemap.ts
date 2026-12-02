import type { MetadataRoute } from "next";
import { publicUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${publicUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: [`${publicUrl}/img/panel-claro.png`, `${publicUrl}/img/ejemplo-plano.png`],
    },
  ];
}
