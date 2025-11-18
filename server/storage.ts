import { type Medication, type InsertMedication, medications } from "@shared/schema";
import { db } from "./db";
import { sql, ilike, or } from "drizzle-orm";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllMedications(): Promise<Medication[]>;
  searchMedications(query: string): Promise<Medication[]>;
  getMedicationById(id: string): Promise<Medication | undefined>;
  createMedication(medication: InsertMedication): Promise<Medication>;
  updateMedication(id: string, medication: Partial<InsertMedication>): Promise<Medication | undefined>;
  deleteMedication(id: string): Promise<boolean>;
}

export class DbStorage implements IStorage {
  async getAllMedications(): Promise<Medication[]> {
    return await db.select().from(medications);
  }

  async searchMedications(query: string): Promise<Medication[]> {
    if (!query || query.trim() === "") {
      return [];
    }

    const searchTerm = `%${query.toLowerCase().trim()}%`;
    
    const results = await db
      .select()
      .from(medications)
      .where(
        or(
          ilike(medications.genericName, searchTerm),
          sql`EXISTS (
            SELECT 1 FROM unnest(${medications.brandNames}) AS brand_name
            WHERE LOWER(brand_name) LIKE ${searchTerm}
          )`
        )
      );

    return results;
  }

  async getMedicationById(id: string): Promise<Medication | undefined> {
    const result = await db
      .select()
      .from(medications)
      .where(sql`${medications.id} = ${id}`)
      .limit(1);
    
    return result[0];
  }

  async createMedication(medication: InsertMedication): Promise<Medication> {
    const result = await db
      .insert(medications)
      .values({
        id: randomUUID(),
        ...medication,
      })
      .returning();
    
    return result[0];
  }

  async updateMedication(id: string, medication: Partial<InsertMedication>): Promise<Medication | undefined> {
    const result = await db
      .update(medications)
      .set(medication)
      .where(sql`${medications.id} = ${id}`)
      .returning();
    
    return result[0];
  }

  async deleteMedication(id: string): Promise<boolean> {
    const result = await db
      .delete(medications)
      .where(sql`${medications.id} = ${id}`)
      .returning();
    
    return result.length > 0;
  }
}

export const storage = new DbStorage();
