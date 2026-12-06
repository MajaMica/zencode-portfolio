import type { Metadata } from "next";
import { fontClasses } from "@/app/fonts";
import "@/app/globals.css";

export const metadata: Metadata = {
  title:
    "Marija Dogandzic — Full-Stack Developer | ZenCode",
  description:
    "Full-stack developer with seven years in production. Backend services, mobile applications and large WooCommerce platforms. Based in Serbia, relocating to Germany.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontClasses}>
      <body>{children}</body>
    </html>
  );
}
