import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long."),

  email: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(254, "Email address is too long."),

  businessType: z
    .string()
    .trim()
    .min(1, "Please select your business industry.")
    .max(100, "Business type is too long."),

  message: z
    .string()
    .trim()
    .min(
      10,
      "Please describe your project requirements (at least 10 characters)."
    )
    .max(5000, "Message is too long."),
});

export type ContactFormData = z.infer<typeof contactSchema>;