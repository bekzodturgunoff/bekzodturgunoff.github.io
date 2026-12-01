import {getDictionary} from "@/i18n";
import Home from "@/components/Home";

type Props = {params: Promise<{lang: string}>};

export default async function LangPage({params}: Props) {
  const {lang} = await params;
  return <Home t={getDictionary(lang)} lang={lang} />;
}
