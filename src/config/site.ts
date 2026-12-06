export const siteConfig = {
  name: "Softiverse",
  tagline: "Smarter Systems. Better Business.",
  description:
    "Softiverse is a US-focused digital solutions, software development, and business automation agency helping growing companies capture more leads, streamline operations, and improve customer management.",
  // Configurable production domain placeholder — replace with your live domain before launch.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://softiverse.example.com",
  // Centralized internal consultation route.
  bookingUrl: "/contact?intent=consultation",
  contact: {
    email: "usamajahanzaib81@gmail.com",
    location: "United States (Remote & Nationwide)",
    hours: "Mon–Fri, 9:00 AM – 6:00 PM EST",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerLinks: {
    company: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    legal: [{ label: "Privacy Policy", href: "/privacy" }],
  },
} as const;
