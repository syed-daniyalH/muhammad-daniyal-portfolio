import type { MetadataRoute } from "next";

import {
  BRAND_APPLICATION_NAME,
  BRAND_DESCRIPTION,
  BRAND_NAME,
} from "@/lib/branding";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BRAND_APPLICATION_NAME,
    short_name: BRAND_NAME,
    description: BRAND_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#08080b",
    theme_color: "#7c7bff",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
