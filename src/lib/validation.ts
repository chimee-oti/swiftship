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

const phone = z
  .string()
  .trim()
  .max(30)
  .regex(/^[+0-9 ()-]*$/, "Use digits only")
  .optional()
  .transform((v) => (v ? v : undefined));

export const inquirySchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("QUOTE"),
    name: z.string().trim().min(1, "Enter your name").max(120),
    email: z.string().trim().toLowerCase().email("Enter a valid email").max(200),
    phone,
    origin: z.string().trim().min(1, "Enter a pickup city").max(120),
    destination: z.string().trim().min(1, "Enter a delivery city").max(120),
    weightKg: z.coerce.number().positive("Enter a weight above 0").max(1000).optional(),
    service: optStr(60),
    message: optStr(1000),
    website: z.string().max(0).optional(), // honeypot: real users leave this empty
  }),
  z.object({
    kind: z.literal("CONTACT"),
    name: z.string().trim().min(1, "Enter your name").max(120),
    email: z.string().trim().toLowerCase().email("Enter a valid email").max(200),
    phone,
    message: z.string().trim().min(5, "Write a short message").max(2000),
    website: z.string().max(0).optional(),
  }),
]);

export const updatePackageSchema = z.object({
  status: z.enum(STATUSES),
  location: optStr(120),
  note: optStr(500),
  estimatedDelivery: z.coerce.date().nullable().optional(),
});
