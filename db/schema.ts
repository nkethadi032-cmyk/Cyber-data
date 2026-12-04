import { pgTable, serial, text, timestamp, uniqueIndex, index } from "drizzle-orm/pg-core";

export const progress = pgTable(
  "progress",
  {
    id: serial().primaryKey(),
    userId: text("user_id").notNull(),
    slug: text().notNull(),
    completedAt: timestamp("completed_at").defaultNow().notNull(),
  },
  (t) => [uniqueIndex("progress_user_slug_idx").on(t.userId, t.slug)]
);

export const bookmarks = pgTable(
  "bookmarks",
  {
    id: serial().primaryKey(),
    userId: text("user_id").notNull(),
    slug: text().notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [uniqueIndex("bookmarks_user_slug_idx").on(t.userId, t.slug)]
);

export const notes = pgTable(
  "notes",
  {
    id: serial().primaryKey(),
    userId: text("user_id").notNull(),
    title: text().notNull(),
    body: text().notNull().default(""),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("notes_user_idx").on(t.userId)]
);
