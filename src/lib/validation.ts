import { z } from "zod";

export const buyerTypes = ["end_user", "investor", "realtor"] as const;

export const visitSlots = [
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
] as const;

const earliestBookableIso = () => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().slice(0, 10);
};

export const leadFormSchema = z
  .object({
    firstName: z.string().trim().min(1, "Enter your first name"),
    lastName: z.string().trim().min(1, "Enter your last name"),
    email: z.string().email("Enter a valid email"),
    phone: z
      .string()
      .trim()
      .min(10, "Enter a phone number")
      .max(20, "Enter a valid phone number"),
    buyerType: z.enum(buyerTypes),
    brokerage: z.string().trim().optional(),
    preferredVisitDate: z.string().min(1, "Select an available date"),
    preferredVisitTime: z.enum(visitSlots, { message: "Select a time" }),
    consent: z.literal(true, { message: "Consent is required to submit" }),
    website: z.string().max(0).optional(),
    pageUrl: z.string().optional(),
    utmSource: z.string().optional(),
    utmMedium: z.string().optional(),
    utmCampaign: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.buyerType === "realtor" && !data.brokerage) {
      ctx.addIssue({
        code: "custom",
        message: "Enter your brokerage",
        path: ["brokerage"],
      });
    }
    if (data.preferredVisitDate < earliestBookableIso()) {
      ctx.addIssue({
        code: "custom",
        message: "Visit date cannot be in the past",
        path: ["preferredVisitDate"],
      });
    }
  });

export type LeadFormValues = z.infer<typeof leadFormSchema>;

export const leadApiSchema = leadFormSchema;
