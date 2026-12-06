import { ServiceItem } from "@/types";

export const services: ServiceItem[] = [
  {
    id: "crm-gohighlevel",
    slug: "crm-gohighlevel-solutions",
    title: "CRM & GoHighLevel Solutions",
    shortDescription:
      "Structured CRM setups, custom pipelines, and clean contact management tailored to your sales process.",
    description:
      "We configure and customize CRM and GoHighLevel workspaces so your team has one reliable place to track leads, manage opportunities, and stay on top of every customer conversation.",
    problemSolved:
      "Eliminates scattered spreadsheets, missed follow-ups, and disorganized lead tracking across disconnected tools.",
    deliverables: [
      "CRM configuration",
      "Pipeline setup",
      "Contact management",
      "Opportunity management",
      "Account configuration",
    ],
    businessBenefit:
      "Clear visibility into every stage of your sales pipeline and faster, more consistent lead handling.",
    ctaLabel: "Inquire About CRM Setup",
    icon: "database",
  },
  {
    id: "workflow-automation",
    slug: "business-workflow-automation",
    title: "Business Workflow Automation",
    shortDescription:
      "Automated email, SMS, onboarding, and follow-up sequences that keep leads and clients moving forward.",
    description:
      "We design reliable automation workflows that trigger the right message or internal task the moment a prospect fills out a form, books a call, or becomes a customer.",
    problemSolved:
      "Removes manual data entry, slow lead response times, and repetitive administrative tasks that drain team capacity.",
    deliverables: [
      "Lead capture automation",
      "Email automation",
      "SMS automation",
      "Follow-up workflows",
      "Customer onboarding automation",
      "Appointment reminders",
    ],
    businessBenefit:
      "Immediate lead engagement around the clock and consistent client onboarding without extra manual effort.",
    ctaLabel: "Automate Your Workflows",
    icon: "workflow",
  },
  {
    id: "website-development",
    slug: "website-development",
    title: "Website Development",
    shortDescription:
      "Fast, responsive, conversion-focused business websites and landing pages built with modern engineering.",
    description:
      "We build clean, high-performing business websites and dedicated landing pages designed to communicate your value clearly and turn visitors into qualified inquiries.",
    problemSolved:
      "Replaces outdated, slow, or confusing websites that fail to build credibility or generate leads.",
    deliverables: [
      "Business websites",
      "Landing pages",
      "Responsive websites",
      "Conversion-focused designs",
    ],
    businessBenefit:
      "A trustworthy digital presence that loads quickly on every device and guides visitors toward booking or contacting you.",
    ctaLabel: "Discuss Your Website",
    icon: "globe",
  },
  {
    id: "sales-funnels",
    slug: "sales-funnels",
    title: "Sales Funnels",
    shortDescription:
      "Focused lead generation, opt-in, and booking funnels engineered to guide prospects to take action.",
    description:
      "We structure step-by-step funnel pages with clear messaging, streamlined forms, and integrated tracking so your marketing traffic converts into booked calls and inquiries.",
    problemSolved:
      "Fixes leaky marketing campaigns where ad clicks or organic visitors drop off without submitting their details.",
    deliverables: [
      "Lead generation funnels",
      "Sales funnels",
      "Opt-in pages",
      "Booking funnels",
      "Funnel optimization",
    ],
    businessBenefit:
      "Higher lead capture efficiency from your existing traffic and a smoother path from discovery to consultation.",
    ctaLabel: "Build a Conversion Funnel",
    icon: "trendingUp",
  },
  {
    id: "appointment-booking",
    slug: "appointment-booking-systems",
    title: "Appointment & Booking Systems",
    shortDescription:
      "Frictionless online scheduling with automated confirmations, reminders, and calendar routing.",
    description:
      "We implement online booking calendars connected directly to your CRM and team availability, complete with automated SMS and email reminders to reduce missed appointments.",
    problemSolved:
      "Ends back-and-forth scheduling emails, double bookings, and preventable no-shows.",
    deliverables: [
      "Online calendars",
      "Appointment scheduling",
      "Automated reminders",
      "Booking workflows",
    ],
    businessBenefit:
      "Prospects book at their convenience while your team receives qualified, pre-confirmed appointments.",
    ctaLabel: "Set Up Online Booking",
    icon: "calendar",
  },
  {
    id: "ai-automation",
    slug: "ai-automation",
    title: "AI Automation",
    shortDescription:
      "Practical AI chatbots, lead qualification, and workflow integrations built for real business operations.",
    description:
      "We integrate practical AI assistants into your website, messaging channels, and internal workflows to answer common questions, qualify inquiries, and route requests accurately.",
    problemSolved:
      "Prevents after-hours lead drop-off and reduces repetitive front-desk or support triage.",
    deliverables: [
      "AI-powered chatbots",
      "Intelligent lead qualification",
      "AI-assisted customer support",
      "AI workflow integrations",
    ],
    businessBenefit:
      "Faster first responses and smarter lead routing while keeping human oversight where it matters.",
    ctaLabel: "Explore AI Automation",
    icon: "bot",
  },
  {
    id: "reputation-management",
    slug: "reputation-management",
    title: "Reputation Management",
    shortDescription:
      "Automated review requests and structured customer feedback workflows that strengthen local trust.",
    description:
      "We set up automated post-service review request sequences and feedback routing so happy customers can easily leave public reviews while concerns are caught early.",
    problemSolved:
      "Solves the common gap where satisfied customers rarely leave reviews simply because nobody asks at the right time.",
    deliverables: [
      "Review request automation",
      "Customer feedback workflows",
      "Reputation management systems",
    ],
    businessBenefit:
      "Steady, authentic customer review growth that supports local search visibility and buyer confidence.",
    ctaLabel: "Improve Your Reputation Flow",
    icon: "star",
  },
  {
    id: "integrations-marketing",
    slug: "integrations-marketing-automation",
    title: "Integrations & Marketing Automation",
    shortDescription:
      "Connected APIs, third-party tools, email campaigns, and nurturing workflows that work as one system.",
    description:
      "We connect your website, CRM, forms, calendars, and marketing tools through clean API and webhook integrations alongside structured email nurturing campaigns.",
    problemSolved:
      "Eliminates data silos between tools and ensures leads receive relevant, timely follow-up.",
    deliverables: [
      "Third-party integrations",
      "API integrations",
      "Email campaigns",
      "Customer nurturing workflows",
    ],
    businessBenefit:
      "A unified operational stack where data flows reliably and prospects stay engaged over time.",
    ctaLabel: "Connect Your Systems",
    icon: "layers",
  },
];

export const serviceOptions = services.map((service) => service.title);
