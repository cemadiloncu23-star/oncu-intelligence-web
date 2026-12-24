import { METIN } from "@/lib/site/metin";
import { SITE_URL } from "@/lib/site-config";

/** Yapılandırılmış veri: yalnız sayfada da görünen bilgiler. */
export default function MarketingJsonLd() {
  const kurum = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ÖNC Intelligence",
    url: SITE_URL,
    logo: `${SITE_URL}/oncu-intelligence-logo.png`,
    description: METIN.tr.alt.kim,
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(kurum) }} />;
}
