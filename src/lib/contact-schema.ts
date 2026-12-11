import { z } from "zod";

export const inquiryTypes = [
  "Business Partnership",
  "Product Innovation",
  "Technology Services",
  "Global Sourcing",
  "Corporate Gifting",
  "Careers",
  "General Inquiry",
] as const;

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Please enter a valid business email").max(160),
  company: z.string().trim().min(2, "Please enter your company name").max(120),
  country: z.string().trim().min(2, "Please enter your country").max(80),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[+()\d\s-]*$/, "Phone may only contain digits, spaces, + ( ) -")
    .optional()
    .or(z.literal("")),
  inquiryType: z.enum(inquiryTypes, { message: "Please choose an inquiry type" }),
  message: z.string().trim().min(20, "Please share a little more detail (20+ characters)").max(4000),
  // honeypot — must stay empty
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
