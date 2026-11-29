import type { Metadata } from "next";
import {
  Manrope,
  Geist_Mono,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title:
    "Marija Dogandzic — Full-Stack Developer | ZenCode",
  description:
    "Full-stack developer with seven years in production. Backend services, mobile applications and large WooCommerce platforms. Based in Serbia, relocating to Germany.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}