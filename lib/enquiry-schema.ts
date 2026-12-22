import { z } from "zod"

export const enquirySources = ["home", "footer", "popup", "contact", "enquire"] as const
export type EnquirySource = (typeof enquirySources)[number]

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => value || null)

// Unknown keys are dropped, so only these fields can ever reach the database.
export const enquirySchema = z.object({
  source: z.enum(enquirySources),
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/),
  company: optionalText(150),
  address: optionalText(300),
  employees: optionalText(20),
  certification: optionalText(100),
  message: optionalText(2000),
})
