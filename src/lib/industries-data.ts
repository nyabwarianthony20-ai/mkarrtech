import { Building2, Landmark, GraduationCap, HeartHandshake, User, type LucideIcon } from "lucide-react";

export type Industry = {
  slug: string;
  icon: LucideIcon;
  title: string;
  description: string;
  benefits: string[];
  image: string;
  imageAlt: string;
};

export const industries: Industry[] = [
  {
    slug: "small-businesses",
    icon: Building2,
    title: "Small Businesses",
    description:
      "Small businesses can use the right technology to operate more efficiently, reach customers more effectively, and compete with larger players without large overhead.",
    benefits: [
      "Reliable connectivity and working equipment for daily operations",
      "Practical software tools that simplify everyday tasks",
      "Affordable IT support without the cost of an in-house team",
    ],
    image: "/images/photos/small-business.jpg",
    imageAlt: "A small business owner in his shop",
  },
  {
    slug: "corporate-organizations",
    icon: Landmark,
    title: "Corporate Organizations",
    description:
      "Established organizations rely on stable infrastructure, secure systems, and dependable support to keep operations running smoothly at scale.",
    benefits: [
      "Robust networking and infrastructure support",
      "Cybersecurity practices suited to organizational risk",
      "Custom software to streamline internal processes",
    ],
    image: "/images/photos/corporate-office.jpg",
    imageAlt: "A team of corporate professionals in a meeting",
  },
  {
    slug: "educational-institutions",
    icon: GraduationCap,
    title: "Educational Institutions",
    description:
      "Schools, colleges, and training centers benefit from dependable connectivity, well-maintained computer labs, and practical digital skills training for staff and students.",
    benefits: [
      "Dependable connectivity across campus facilities",
      "Computer lab setup, maintenance, and support",
      "Technology training for staff and students",
    ],
    image: "/images/photos/education-tech.jpg",
    imageAlt: "A teacher working on a laptop at the front of her classroom",
  },
  {
    slug: "nonprofits",
    icon: HeartHandshake,
    title: "Nonprofits",
    description:
      "Nonprofit organizations can extend their impact with cost-conscious technology solutions that support communication, data management, and day-to-day operations.",
    benefits: [
      "Budget-conscious technology recommendations",
      "Practical data management for program and donor information",
      "Reliable IT support to keep operations running",
    ],
    image: "/images/photos/nonprofit.jpg",
    imageAlt: "A group collaborating together on laptops",
  },
  {
    slug: "individual-customers",
    icon: User,
    title: "Individual Customers",
    description:
      "Individuals looking for reliable home connectivity, a new computer, or help resolving a technical problem can count on straightforward, honest support.",
    benefits: [
      "Clear guidance on connectivity and computer options",
      "Friendly, accessible troubleshooting support",
      "Fair, practical recommendations without upselling",
    ],
    image: "/images/photos/individual-user.jpg",
    imageAlt: "Two friends looking at a laptop together outdoors",
  },
];
