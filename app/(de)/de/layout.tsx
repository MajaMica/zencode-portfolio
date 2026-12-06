import type { Metadata } from "next";
import { fontClasses } from "@/app/fonts";
import "@/app/globals.css";

export const metadata: Metadata = {
  title:
    "Marija Dogandzic — Senior Full-Stack-Entwicklerin | ZenCode",
  description:
    "Senior Full-Stack-Entwicklerin mit sieben Jahren Berufserfahrung. Backend-Systeme, mobile Anwendungen und komplexe WooCommerce-Plattformen. Derzeit in Serbien, geplanter Umzug nach Deutschland.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={fontClasses}>
      <body>{children}</body>
    </html>
  );
}
