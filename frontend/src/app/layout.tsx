import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GramMitra — AI-Powered Rural Governance Copilot",
  description:
    "Transforming Gram Panchayats through Agentic AI. Empowering progressive villages with AI-driven governance, citizen engagement, and rural development intelligence.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  );
}
