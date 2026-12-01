import Link from "next/link";
import Document from "@/components/Document";

export default function NotFound() {
  return (
    <Document lang="en">
      <main className="wrap notfound">
        <p className="intro-meta">404</p>
        <h1 className="cs-title">This page doesn’t exist.</h1>
        <p>
          <Link href="/en">Go to the home page</Link>
        </p>
      </main>
    </Document>
  );
}
