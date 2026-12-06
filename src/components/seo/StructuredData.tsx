import { siteConfig } from "@/config/site";

export function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    email: siteConfig.contact.email,
    serviceType: [
      "CRM & GoHighLevel Solutions",
      "Business Workflow Automation",
      "Website Development",
      "Sales Funnels",
      "Appointment & Booking Systems",
      "AI Automation",
      "Reputation Management",
      "Integrations & Marketing Automation",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
    />
  );
}
