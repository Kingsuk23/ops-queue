import {
  index,
  integer,
  jsonb,
  pgTable,
  varchar,
  uuid,
  text,
  timestamp,
  pgEnum,
} from "drizzle-orm/pg-core";

export const assignmentStatus = pgEnum("assignment_status", [
  "pending",
  "assigned",
  "unassigned",
]);

export const agentTable = pgTable(
  "agent",
  {
    id: integer("id")
      .primaryKey()
      .generatedAlwaysAsIdentity()
      .unique()
      .notNull(),
    name: varchar("name", { length: 255 }).notNull(),
    skills: jsonb("skills").$type<string[]>().notNull(),
    capacity: integer("capacity").notNull(),
  },
  (t) => [
    index("skills_idx").on(t.skills),
    index("capacity_idx").on(t.capacity),
  ],
);

export const assignmentTable = pgTable("assignment", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity().unique().notNull(),
  assign_agent_id: integer("assign_agent_id").references(() => agentTable.id, {
    onDelete: "cascade",
  }),
  unsigned_reason: text("unsigned_reason"),
  title: text("title"),
  priority: integer("priority"),
  skill: text("skill"),
  effort: integer("effort"),
  idempotency_key: uuid("idempotent_key").unique(),
  status: assignmentStatus("status").default("pending").notNull(),
  created: timestamp("created", { withTimezone: true }).notNull().defaultNow(),
});
