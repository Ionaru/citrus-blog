import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm/sql";

export const sessionsTable = sqliteTable("sessions", {
  id: text("id").primaryKey(),
  data: text("data").notNull(),
  expiresAt: integer("expires_at").notNull(),
});

export const reactionsTable = sqliteTable("reactions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  user: text("user").notNull(),
  blog: text("blog").notNull(),
  reaction: text("reaction").notNull(),
  createdAt: integer("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
