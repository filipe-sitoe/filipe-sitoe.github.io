import portrait from "@/assets/hero/coder.webp";
import { disciplines, otherSkills, site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.fullName,
  jobTitle: site.role,
  url: siteUrl,
  image: new URL(portrait.src, siteUrl).href,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Maputo", addressCountry: "MZ" },
  knowsAbout: [...disciplines, otherSkills].flatMap(({ groups }) => groups.flatMap(({ items }) => items)),
  sameAs: [site.linkedin],
};

export function PersonJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
    />
  );
}
