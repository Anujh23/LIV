import LegalPage from "@/components/site/LegalPage";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

const doc = site.legal.disclaimer;

export const metadata = pageMeta(doc.seo, "/legal/disclaimer");

export default function Page() {
  return <LegalPage title={doc.title} updated={doc.updated} intro={doc.intro} sections={doc.sections} />;
}
