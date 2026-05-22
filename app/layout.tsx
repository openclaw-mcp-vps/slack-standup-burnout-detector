import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Burnout Detector – Spot Team Burnout Signals in Slack",
  description: "Analyzes Slack message patterns, response times, and emoji usage to identify team members showing burnout signals. Built for engineering managers and HR teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fa008714-93b0-46d7-9423-f66d0a752455"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
