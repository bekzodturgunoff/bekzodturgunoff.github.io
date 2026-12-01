import {getDictionary} from "@/i18n";
import Document from "@/components/Document";
import Home from "@/components/Home";

/** "/" shows the English page; /en is its canonical URL. */
export const metadata = {alternates: {canonical: "https://itsbek.me/en"}};

export default function RootPage() {
  return (
    <Document lang="en">
      <Home t={getDictionary("en")} lang="en" />
    </Document>
  );
}
