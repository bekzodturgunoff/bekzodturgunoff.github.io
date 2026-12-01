/** The <html> shell, rendered per language so the lang attribute is right in the static HTML. */
export default function Document({lang, children}: {lang: string; children: React.ReactNode}) {
  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}
