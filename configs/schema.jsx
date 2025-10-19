import { json, pgTable, serial, varchar } from "drizzle-orm/pg-core";

export const courselist = pgTable("courselist", {
  id: serial("id").primaryKey(),
  courseid: varchar("courseid").notNull(),
  name: varchar("name").notNull(),
  category: varchar("category").notNull(),
  level: varchar("level").notNull(),
  includeVideo: varchar("includeVideo").notNull().default('yes'),

  courseoutput: json("courseoutput").notNull(),
  createdby: varchar("createdby").notNull(),
  username: varchar("username"),
  userprofileimage: varchar("userprofileimage"),
});

