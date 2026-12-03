import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BMV Showtime",
    short_name: "BMV Showtime",
    description: "ตารางเวลาแสดง Big Mountain Village 2026",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0d1b",
    theme_color: "#0a0d1b",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
