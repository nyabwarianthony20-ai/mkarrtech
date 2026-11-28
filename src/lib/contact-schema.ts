import { z } from "zod";

export const serviceOptions = [
  { value: "it-support-consulting", label: "IT Support & Consulting" },
  { value: "starlink-computer-sales", label: "Starlink & Computer Sales" },
  { value: "computer-maintenance", label: "Computer Maintenance" },
  { value: "networking-solutions", label: "Networking Solutions" },
  { value: "captive-portal-solutions", label: "Captive Portal Solutions" },
  { value: "software-development", label: "Software Development" },
  { value: "website-development", label: "Website Development" },
  { value: "cybersecurity", label: "Cybersecurity" },
  { value: "data-management", label: "Data Management" },
  { value: "digital-services", label: "Digital Services" },
  { value: "technology-training", label: "Technology Training" },
  { value: "other", label: "Other / Not Sure" },
] as const;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long.")
    .optional()
    .or(z.literal("")),
  service: z.string().trim().min(1, "Please select a service of interest."),
  message: z
    .string()
    .trim()
    .min(10, "Please provide a few more details (at least 10 characters).")
    .max(2000, "Message is too long."),
  // Honeypot field — must stay empty. Real users never see or fill it.
  company: z.string().max(0, "Spam detected.").optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
