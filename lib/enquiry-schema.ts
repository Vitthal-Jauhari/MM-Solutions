import { z } from "zod"

export const enquirySources = ["home", "footer", "popup", "contact", "enquire"] as const
export type EnquirySource = (typeof enquirySources)[number]

export const certificationOptions = [
  { value: "cmmi-level-3", label: "CMMI Level 3 - Defined (Appraisal)" },
  { value: "cmmi-level-5", label: "CMMI Level 5 - Optimizing (Appraisal)" },
  { value: "cmmi-dev", label: "CMMI for Development (CMMI-DEV)" },
  { value: "cmmi-svc", label: "CMMI for Services (CMMI-SVC)" },
  { value: "cmmi-other", label: "CMMI - Other Levels / Domains" },
  { value: "iso-9001", label: "ISO 9001 - Quality Management" },
  { value: "iso-14001", label: "ISO 14001 - Environmental Management" },
  { value: "iso-22000", label: "ISO 22000 - Food Safety Management" },
  { value: "iso-27001", label: "ISO 27001 - Information Security" },
  { value: "iso-28000", label: "ISO 28000 - Supply Chain Security" },
  { value: "iso-31000", label: "ISO 31000 - Risk Management" },
  { value: "iso-20000", label: "ISO 20000 - IT Service Management" },
  { value: "iso-50001", label: "ISO 50001 - Energy Management" },
  { value: "iso-45001", label: "ISO 45001 - Occupational Health & Safety" },
  { value: "haccp", label: "HACCP - Food Safety" },
  { value: "gmp", label: "GMP - Good Manufacturing Practice" },
  { value: "glp", label: "GLP - Good Laboratory Practice" },
  { value: "ohsas-18001", label: "OHSAS 18001 - Occupational Health & Safety" },
  { value: "sa-8000", label: "SA 8000 - Social Accountability" },
  { value: "other", label: "Other Services" },
] as const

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
