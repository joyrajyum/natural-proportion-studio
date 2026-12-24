import { z } from "zod";

export const bookingRequestSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Please enter your name.")
      .max(100, "Name must be 100 characters or fewer."),
    phone: z
      .string()
      .trim()
      .min(7, "Please enter a valid phone number.")
      .max(30, "Phone number must be 30 characters or fewer.")
      .regex(/^[+\d(][\d\s().-]*$/, "Please enter a valid phone number.")
      .refine((value) => (value.match(/\d/g) ?? []).length >= 7, "Please enter a valid phone number."),
    service: z
      .string()
      .trim()
      .min(1, "Please choose a service or select ‘Not sure yet’.")
      .max(100, "Service must be 100 characters or fewer."),
    notes: z.string().trim().max(1000, "Notes must be 1,000 characters or fewer.").default(""),
    consent: z.literal(true, { error: "Please agree before sending your request." }),
  })
  .strict();

export type BookingRequest = z.infer<typeof bookingRequestSchema>;