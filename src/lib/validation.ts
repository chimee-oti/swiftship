import { z } from "zod";
import { STATUSES } from "./status";

const optStr = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined));

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(200),
  password: z.string().min(1).max(200),
});

export const createPackageSchema = z.object({
  senderName: z.string().trim().min(1).max(120),
  senderPhone: optStr(30),
  receiverName: z.string().trim().min(1).max(120),
  receiverPhone: optStr(30),
  receiverAddress: optStr(300),
  origin: z.string().trim().min(1).max(120),
  destination: z.string().trim().min(1).max(120),
  weightKg: z.coerce.number().positive().max(10000).optional(),
  description: optStr(500),
  estimatedDelivery: z.coerce.date().optional(),
});

export const updatePackageSchema = z.object({
  status: z.enum(STATUSES),
  location: optStr(120),
  note: optStr(500),
  estimatedDelivery: z.coerce.date().nullable().optional(),
});
