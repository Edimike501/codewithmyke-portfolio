import { portfolioData } from "@/data/portfolio";
import { siteConfig } from "@/lib/seo";

export function JsonLd() {
  const isRealUrl = (url: string) =>
    url.startsWith("http") && !url.includes("YOUR_");

  // Public profile URLs for Google Knowledge Graph entity linking.
  // Placeholder URLs (containing "YOUR_") are automatically skipped until replaced in src/lib/seo.ts.
  const sameAs = [
    siteConfig.socials.github,
    siteConfig.socials.linkedin,
    siteConfig.socials.x,
    siteConfig.socials.facebook,
    siteConfig.socials.instagram,
    siteConfig.socials.tiktok
  ].filter(isRealUrl);

  const knowsAbout = Array.from(
    new Set([
      ...portfolioData.skills.flatMap((category) =>
        category.skills.map((skill) => skill.name)
      ),
      ...portfolioData.architecture.pillars.map((pillar) => pillar.title),
      "Backend Engineering",
      "Full-Stack Development",
      "API Architecture",
      "AI Automation Workflows"
    ])
  );

  const affiliations = portfolioData.partnerships.map((partner) => ({
    "@type": "Organization",
    name: partner.companyName,
    ...(partner.url && partner.url.startsWith("http")
      ? { url: partner.url }
      : {})
  }));

  const featuredProjects = portfolioData.projects
    .filter((project) => project.featured !== false)
    .map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareApplication",
        name: project.title,
        description: project.description,
        applicationCategory: "WebApplication",
        operatingSystem: "Web",
        ...(project.links.demo ? { url: project.links.demo } : {}),
        ...(project.links.github ? { sameAs: project.links.github } : {}),
        author: {
          "@id": `${siteConfig.url}/#person`
        }
      }
    }));

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: siteConfig.name,
        alternateName: [...siteConfig.alternateNames],
        url: siteConfig.url,
        image: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/images/profile-social.jpg`,
          width: 800,
          height: 800
        },
        jobTitle: siteConfig.role,
        description: siteConfig.description,
        email: `mailto:${portfolioData.identity.email}`,
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "inquiries",
            email: portfolioData.identity.email,
            ...(isRealUrl(siteConfig.socials.whatsapp)
              ? { url: siteConfig.socials.whatsapp }
              : {}),
            availableLanguage: ["English"]
          }
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.location.city,
          addressCountry: siteConfig.location.countryCode
        },
        affiliation: affiliations,
        knowsAbout,
        sameAs
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.title,
        alternateName: siteConfig.alias,
        description: siteConfig.description,
        inLanguage: "en-US",
        publisher: {
          "@id": `${siteConfig.url}/#person`
        }
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteConfig.url}/#profilepage`,
        url: siteConfig.url,
        name: siteConfig.title,
        description: siteConfig.description,
        isPartOf: {
          "@id": `${siteConfig.url}/#website`
        },
        mainEntity: {
          "@id": `${siteConfig.url}/#person`
        },
        about: {
          "@id": `${siteConfig.url}/#person`
        }
      },
      {
        "@type": "ItemList",
        "@id": `${siteConfig.url}/#projects`,
        name: `Selected Software Engineering Projects by ${siteConfig.name}`,
        itemListElement: featuredProjects
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
