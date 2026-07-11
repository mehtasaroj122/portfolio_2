import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Saroj Mehta — Android & Web Developer",
    short_name: "Saroj Mehta",
    description:
      "Portfolio of Saroj Mehta, an Android and web developer from Nepal creating responsive websites, mobile applications, and full-stack digital systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#08090D",
    theme_color: "#7C5CFF",
    icons: [
      {
        src: "/icons/sm.svg",
        sizes: "192x192",
        type: "image/svg+xml",
      },
    ],
  };
}
