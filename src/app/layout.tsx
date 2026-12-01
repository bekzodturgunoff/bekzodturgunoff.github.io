import type {Metadata, Viewport} from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://itsbek.me"),
  title: "Bekzod Turgunov — Frontend & full-stack developer",
  description:
    "Frontend and full-stack developer in Namangan, Uzbekistan. Lead frontend developer at Octopos, a restaurant and retail POS platform.",
};

export const viewport: Viewport = {themeColor: "#f6f3ec"};

/** The [lang] pages render their own <html lang>; this root layout only passes children through. */
export default function RootLayout({children}: {children: React.ReactNode}) {
  return children;
}
