import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/navigation";

// Metadata shown by browsers and search engines for every page in the app.
export const metadata: Metadata = {
  title: "Pathfinder | Skill Roadmap Explorer",
  description: "Explore software engineering careers through connected skills.",
};

// The root layout wraps every route with the document shell and main navigation.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        {children}
      </body>
    </html>
  );
}
