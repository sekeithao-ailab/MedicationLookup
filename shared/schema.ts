import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const medications = pgTable("medications", {
  id: varchar("id").primaryKey(),
  genericName: text("generic_name").notNull(),
  brandNames: text("brand_names").array().notNull(),
  primaryUse: text("primary_use").notNull(),
  howToTake: text("how_to_take").notNull(),
  warnings: text("warnings").notNull(),
  commonSideEffects: text("common_side_effects").notNull(),
});

export const insertMedicationSchema = createInsertSchema(medications).omit({
  id: true,
});

export type InsertMedication = z.infer<typeof insertMedicationSchema>;
export type Medication = typeof medications.$inferSelect;
