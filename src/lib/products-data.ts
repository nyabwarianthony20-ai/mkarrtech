import { Satellite, Laptop, Router, ShieldCheck, Server, Wifi, type LucideIcon } from "lucide-react";

export type Product = {
  slug: string;
  icon: LucideIcon;
  category: string;
  title: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
};

export const products: Product[] = [
  {
    slug: "starlink-connectivity",
    icon: Satellite,
    category: "Connectivity",
    title: "Starlink Connectivity Equipment",
    description:
      "Satellite internet equipment and setup support for locations that need reliable connectivity beyond traditional infrastructure.",
    features: ["Equipment sourcing guidance", "Installation support", "Setup and configuration assistance"],
    image: "/images/photos/starlink-equipment.jpg",
    imageAlt: "A Starlink satellite internet terminal mounted on its stand outdoors",
  },
  {
    slug: "desktops-laptops",
    icon: Laptop,
    category: "Computing",
    title: "Desktops & Laptops",
    description:
      "Computers suited to home, business, and institutional use, with guidance to help you choose the right specification for your needs.",
    features: ["New and configured options", "Needs-based recommendations", "Setup and basic software installation"],
    image: "/images/photos/desktops-laptops.jpg",
    imageAlt: "A desktop computer and laptop set up on an office desk",
  },
  {
    slug: "networking-equipment",
    icon: Router,
    category: "Networking",
    title: "Networking Equipment",
    description:
      "Routers, switches, access points, and related hardware for building or expanding reliable office and facility networks.",
    features: ["Equipment sourcing", "Configuration support", "Compatibility guidance"],
    image: "/images/photos/networking-cables.jpg",
    imageAlt: "Structured network cabling patched into a switch",
  },
  {
    slug: "wifi-access-solutions",
    icon: Wifi,
    category: "Networking",
    title: "Wi-Fi & Captive Portal Access Solutions",
    description:
      "Managed Wi-Fi access setups including captive portal configuration for guest networks and controlled access environments.",
    features: ["Guest access configuration", "Authentication setup", "Usage policy guidance"],
    image: "/images/photos/wifi-router.jpg",
    imageAlt: "A modern Wi-Fi router with antennas",
  },
  {
    slug: "security-solutions",
    icon: ShieldCheck,
    category: "Security",
    title: "Cybersecurity Tools & Services",
    description:
      "Security-focused products and services to help protect devices, networks, and business data from common threats.",
    features: ["Security assessment", "Protective tooling guidance", "Staff awareness support"],
    image: "/images/photos/cybersecurity.jpg",
    imageAlt: "Cybersecurity monitoring and protection visualization",
  },
  {
    slug: "server-infrastructure",
    icon: Server,
    category: "Infrastructure",
    title: "Server & Infrastructure Solutions",
    description:
      "Server hardware and infrastructure guidance for organizations that need reliable, well-managed on-premise or hybrid systems.",
    features: ["Infrastructure planning", "Hardware sourcing", "Configuration support"],
    image: "/images/photos/server-room.jpg",
    imageAlt: "Server racks in a data center",
  },
];
