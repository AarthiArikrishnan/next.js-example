// import {
//   pgTable,
//   serial,
//   text,
//   varchar,
//   integer,
//   timestamp,
//   json,
//   uniqueIndex,
//   index,
// } from "drizzle-orm/pg-core";

// // ========== PRODUCTS ==========
// export const products = pgTable(
//   "products",
//   {
//     id: serial("id").primaryKey(),

//     // Core product info
//     name: varchar("name", { length: 120 }).notNull(),
//     slug: varchar("slug", { length: 140 }).notNull(),
//     tagline: varchar("tagline", { length: 200 }),
//     description: text("description"),

//     // Links & media
//     websiteUrl: text("website_url"),
//     tags: json("tags").$type<string[]>(),

//     // Voting
//     voteCount: integer("vote_count").notNull().default(0),

//     // Metadata
//     createdAt: timestamp("created_at", {
//       withTimezone: true,
//     }).defaultNow(),

//     approvedAt: timestamp("approved_at", {
//       withTimezone: true,
//     }),

//     status: varchar("status", { length: 20 }).default("pending"),

//     submittedBy: varchar("submitted_by", {
//       length: 120,
//     }).default("anonymous"),

//     userId: varchar("user_id", { length: 255 }),

//     organizationId: varchar("organization_id", {
//       length: 255, // Clerk org ID
//     }),
//   },
//   (table) => ({
//     slugIdx: uniqueIndex("products_slug_idx").on(table.slug),
//     statusIdx: index("products_status_idx").on(table.status),
//     organizationIdx: index("products_organization_idx").on(
//       table.organizationId
//     ),
//   })
// );

import {
  pgTable,
  text,
  uuid,
  integer,
  timestamp,
  uniqueIndex,
  index,
} from "drizzle-orm/pg-core";

// // ========== PRODUCTS ==========
export const products = pgTable(
  "products",

  {
    id: uuid("id").primaryKey().defaultRandom(),

    // Core product info
    name: text("name").notNull(),
    slug: text("slug").notNull(),

    tagline: text("tagline"),
    description: text("description"),

    // Links & media
    websiteUrl: text("website_url"),
    tags: text("tags").array(),

    // Voting
    voteCount: integer("vote_count").default(0),

    // Metadata
    createdAt: timestamp("created_at", { withTimezone: false }).defaultNow(),
    approvedAt: timestamp("approved_at", { withTimezone: false }),

    status: text("status").notNull(),

    submittedBy: text("submitted_by"),
    userId: text("user_id"),
    organizationId: text("organization_id"),
  },
  (table) => ({
    slugIdx: uniqueIndex("products_slug_idx").on(table.slug),
    statusIdx: index("products_status_idx").on(table.status),
    organizationIdx: index("products_organization_idx").on(
      table.organizationId,
    ),
  }),
);
