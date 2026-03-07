import { z } from "zod";

export const rsvpSchema = z.object({
  firstName: z.string().min(2, "Минимум 2 символа"),
  lastName: z.string().min(2, "Минимум 2 символа"),
  phone: z
    .string()
    .regex(
      /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/,
      "Введите номер в формате +7 (XXX) XXX-XX-XX"
    ),
  attending: z.enum(["yes", "no"], {
    message: "Пожалуйста, выберите вариант",
  }),
  guestCount: z.number().min(1).max(5).optional(),
  dietary: z.array(z.string()).optional(),
  hasChildren: z.enum(["yes", "no"]).optional(),
  childrenCount: z.number().min(1).max(10).optional(),
  needsTransfer: z.enum(["yes", "no"]).optional(),
  wishes: z.string().optional(),
});

export type RSVPFormData = z.infer<typeof rsvpSchema>;
