export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Anthony Muhati",
  title: "Anthony Muhati — Designer & Developer in Mombasa, Kenya",
  description:
    "Professional websites, web applications, mobile apps, and business systems built for modern businesses across Mombasa, Kenya and beyond. Design-first development with measurable results.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://anthonymuhati.com",
  ogImage: process.env.NEXT_PUBLIC_DEFAULT_OG_IMAGE || "/assets/hero-mockup.webp",
};

export const projectLinks = {
  chinaFurnitureCentre: "https://www.chinafurniturecentre.com/",
  khansTrading: "https://khanstradingltd.com/",
} as const;
