import { pgTable, pgEnum, text, uuid, timestamp, real, index, boolean } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { STATUSES } from "@/lib/status";

export const packageStatus = pgEnum("package_status", STATUSES);

export const packages = pgTable(
  "packages",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    trackingNumber: text("tracking_number").notNull().unique(),
    senderName: text("sender_name").notNull(),
    senderPhone: text("sender_phone"),
    receiverName: text("receiver_name").notNull(),
    receiverPhone: text("receiver_phone"),
    receiverAddress: text("receiver_address"),
    origin: text("origin").notNull(),
    destination: text("destination").notNull(),
    weightKg: real("weight_kg"),
    description: text("description"),
    status: packageStatus("status").notNull().default("CREATED"),
    estimatedDelivery: timestamp("estimated_delivery", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [index("packages_status_idx").on(t.status), index("packages_created_idx").on(t.createdAt)],
);

export const packageEvents = pgTable(
  "package_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    packageId: uuid("package_id")
      .notNull()
      .references(() => packages.id, { onDelete: "cascade" }),
    status: packageStatus("status").notNull(),
    location: text("location"),
    note: text("note"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("events_package_created_idx").on(t.packageId, t.createdAt)],
);

export const admins = pgTable("admins", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: text("name"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const inquiryKind = pgEnum("inquiry_kind", ["QUOTE", "CONTACT"]);

/** Quote requests and contact-form messages from the public site. */
export const inquiries = pgTable(
  "inquiries",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    kind: inquiryKind("kind").notNull(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    origin: text("origin"),
    destination: text("destination"),
    weightKg: real("weight_kg"),
    service: text("service"),
    message: text("message"),
    handled: boolean("handled").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("inquiries_created_idx").on(t.createdAt)],
);
export type Inquiry = typeof inquiries.$inferSelect;

export const packagesRelations = relations(packages, ({ many }) => ({ events: many(packageEvents) }));
export const eventsRelations = relations(packageEvents, ({ one }) => ({
  package: one(packages, { fields: [packageEvents.packageId], references: [packages.id] }),
}));

export type Package = typeof packages.$inferSelect;
export type PackageEvent = typeof packageEvents.$inferSelect;
