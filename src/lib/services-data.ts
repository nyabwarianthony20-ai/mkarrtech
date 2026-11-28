import {
  Headset,
  Satellite,
  Wrench,
  Network,
  Wifi,
  Code2,
  Globe,
  ShieldCheck,
  Database,
  Layers,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  icon: LucideIcon;
  title: string;
  summary: string;
  description: string;
  benefits: string[];
};

export const services: Service[] = [
  {
    slug: "it-support-consulting",
    icon: Headset,
    title: "IT Support & Consulting",
    summary: "Technical troubleshooting, IT guidance, and technology planning for your team.",
    description:
      "MKARR TECH provides responsive IT support and practical consulting to help you resolve technical issues quickly and plan your technology investments with confidence. Whether you need day-to-day troubleshooting or longer-term technology planning, our team works with you to keep your systems running smoothly.",
    benefits: [
      "Faster resolution of everyday technical issues",
      "Clear, practical guidance for technology decisions",
      "A dependable partner you can call on as needs arise",
    ],
  },
  {
    slug: "starlink-computer-sales",
    icon: Satellite,
    title: "Starlink & Computer Sales",
    summary: "Connectivity equipment, computers, and related technology products.",
    description:
      "We supply and help set up Starlink connectivity equipment, computers, and related hardware, guiding you toward options that fit your needs and budget. From initial inquiry to installation support, we help you get connected and equipped with the right technology.",
    benefits: [
      "Access to reliable connectivity and computing equipment",
      "Guidance choosing the right setup for your needs",
      "Support from purchase through to installation",
    ],
  },
  {
    slug: "computer-maintenance",
    icon: Wrench,
    title: "Computer Maintenance",
    summary: "Servicing, diagnostics, upgrades, and troubleshooting for your devices.",
    description:
      "Keep your computers running at their best with routine servicing, diagnostics, and upgrades. We identify the root cause of performance issues and recommend practical, cost-effective fixes rather than unnecessary replacements.",
    benefits: [
      "Extended lifespan for existing equipment",
      "Reduced downtime from recurring technical problems",
      "Honest diagnostics and upgrade recommendations",
    ],
  },
  {
    slug: "networking-solutions",
    icon: Network,
    title: "Networking Solutions",
    summary: "Network design, configuration, optimization, and connectivity support.",
    description:
      "We design, configure, and optimize wired and wireless networks for offices, institutions, and facilities, helping ensure stable connectivity across your premises. Our approach focuses on practical network layouts that match how your organization actually works.",
    benefits: [
      "More stable and predictable connectivity",
      "Networks designed around your physical space and usage",
      "Ongoing support as your network grows",
    ],
  },
  {
    slug: "captive-portal-solutions",
    icon: Wifi,
    title: "Captive Portal Solutions",
    summary: "Controlled Wi-Fi access, guest authentication, and network access management.",
    description:
      "MKARR TECH implements captive portal systems that let you manage guest Wi-Fi access, authenticate users, and control network usage, suited to hospitality venues, offices, and public-facing spaces that need structured, secure access control.",
    benefits: [
      "Controlled, trackable guest network access",
      "Improved network security through managed authentication",
      "A more professional guest Wi-Fi experience",
    ],
  },
  {
    slug: "software-development",
    icon: Code2,
    title: "Software Development",
    summary: "Custom digital applications and business systems built around your workflow.",
    description:
      "We build custom software solutions tailored to the way your organization operates, helping automate manual processes and support better decision-making. From concept through delivery, we work closely with you to build systems that fit your actual requirements.",
    benefits: [
      "Software designed around your specific workflow",
      "Reduced manual work through targeted automation",
      "A technology partner involved from planning to delivery",
    ],
  },
  {
    slug: "website-development",
    icon: Globe,
    title: "Website Development",
    summary: "Modern, responsive, SEO-friendly business websites.",
    description:
      "We design and develop professional, responsive websites built with modern best practices in performance, accessibility, and search engine optimization, so your business has a strong, credible presence online.",
    benefits: [
      "A professional online presence that works on any device",
      "Websites built with SEO fundamentals in mind",
      "Fast-loading, accessible, and easy to maintain",
    ],
  },
  {
    slug: "cybersecurity",
    icon: ShieldCheck,
    title: "Cybersecurity",
    summary: "Security assessments, protection strategies, and cybersecurity awareness.",
    description:
      "We help organizations understand and reduce their cybersecurity risk through practical assessments, protective measures, and awareness training, bringing a security-conscious mindset to every engagement.",
    benefits: [
      "Clearer visibility into your current security posture",
      "Practical steps to reduce common security risks",
      "Greater staff awareness of cybersecurity best practices",
    ],
  },
  {
    slug: "data-management",
    icon: Database,
    title: "Data Management",
    summary: "Practical solutions for organizing, managing, and protecting business information.",
    description:
      "MKARR TECH helps you organize, structure, and safeguard your business data, making information easier to manage, back up, and retrieve when it matters most.",
    benefits: [
      "Better organized and more accessible business information",
      "Reduced risk of data loss through sound backup practices",
      "Data handling practices suited to your organization's size",
    ],
  },
  {
    slug: "digital-services",
    icon: Layers,
    title: "Digital Services",
    summary: "Technology-enabled business solutions tailored to your requirements.",
    description:
      "Beyond our core offerings, we provide a range of digital services tailored to specific client requirements, helping bridge gaps between your business needs and available technology.",
    benefits: [
      "Flexible, tailored support beyond standard service categories",
      "A single technology partner for varied digital needs",
      "Solutions scoped around your actual requirements",
    ],
  },
  {
    slug: "technology-training",
    icon: GraduationCap,
    title: "Technology Training",
    summary: "Practical digital skills and technology training for individuals and organizations.",
    description:
      "We deliver hands-on technology training designed to build practical digital skills, helping individuals and teams use technology more confidently and effectively in their day-to-day work.",
    benefits: [
      "Practical, hands-on learning rather than abstract theory",
      "Training tailored to the audience's starting skill level",
      "More confident, capable technology users across your team",
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
