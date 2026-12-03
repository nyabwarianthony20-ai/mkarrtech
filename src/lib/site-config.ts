export const siteConfig = {
  name: "MKARR TECH",
  tagline: "Smart Technology. Reliable Solutions.",
  description:
    "MKARR TECH is a technology-driven ICT company helping businesses, organizations, and individuals use technology to improve productivity, communication, security, and performance.",
  url: "https://www.mkarrtech.com",
  // NOTE: placeholders below must be replaced with verified business details before launch.
  contact: {
    email: "mkarrtech@gmail.com",
    phone: "+231 88 676 7416",
    phoneSecondary: "+231 77 713 7435",
    whatsapp: "231886767416", // digits only, with country code, for wa.me links
    address: "Parluken City, Grand Kru County, Liberia",
    branches: ["Sinoe County", "River Gee County"],
    hours: "Monday – Friday, 8:00 AM – 5:00 PM", // PLACEHOLDER — confirm operating hours
  },
  social: {
    // PLACEHOLDERS — add verified social profile URLs when available, or remove unused entries.
    linkedin: "",
    facebook: "https://www.facebook.com/mkarrtech",
    twitter: "",
    instagram: "",
  },
  team: {
    ceo: {
      name: "Michael Karr",
      role: "Founder & Chief Executive Officer",
      image: "/images/team/michael-karr.jpg",
      credentials: [
        "Bachelor of Science in Information Technology",
        "Certificate in Project Planning — LIPA",
        "Certificate in Monitoring and Evaluation",
        "Cybersecurity training and related certifications",
      ],
    },
    manager: {
      name: "Eric Morris",
      role: "Business Manager",
      image: "/images/team/eric-morris.jpg",
      credentials: [] as string[],
    },
    members: [
      {
        name: "Jeremiah David Chea Jr.",
        role: "Sales Manager / Electrical Engineer",
        image: "/images/team/jeremiah-chea.jpg",
      },
      {
        name: "Charles Ponney",
        role: "Wireless Network Engineer / Network Administrator",
        image: "/images/team/charles-ponney.jpg",
      },
      {
        name: "Eric Porte",
        role: "Server Administrator / ICT Support Specialist",
        image: "/images/team/eric-porte.jpg",
      },
    ],
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/industries", label: "Industries" },
  { href: "/gallery", label: "Our Work" },
  { href: "/contact", label: "Contact" },
] as const;
