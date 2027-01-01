import { sql } from "drizzle-orm";
import { integer, sqliteTable, text, index } from "drizzle-orm/sqlite-core";

export const reports = sqliteTable("reports", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  description: text("description").notNull(),
  location: text("location").notNull(),
  area: text("area").notNull(),
  category: text("category").notNull(),
  status: text("status").notNull().default("Open"),
  authorId: text("author_id").notNull(),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => [index("reports_created_at_idx").on(table.createdAt)]);
