import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/space-grotesk";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { PWARegister } from "@/components/pwa-register";

const description =
  "Kacper Dula, software engineer in Athens. Secure business platforms in .NET, React and TypeScript, shipped to the cloud with Terraform.";

export const metadata: Metadata = {
  metadataBase: new URL("https://kacperdula.com"),
  title: "Kacper Dula · Software Engineer",
  description,
  manifest: "/manifest.webmanifest",
  keywords: ["Kacper Dula", "Software Engineer", ".NET", "C#", "React", "TypeScript", "Terraform", "Athens"],
  openGraph: {
    title: "Kacper Dula · Software Engineer",
    description,
    type: "website",
    url: "https://kacperdula.com",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Kacper Dula · Secure systems, shipped." }]
  },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"] },
  appleWebApp: { capable: true, title: "Kacper Dula", statusBarStyle: "black-translucent" }
};

export const viewport: Viewport = {
  themeColor: "#0B1A1C"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <PWARegister />
      </body>
    </html>
  );
}
