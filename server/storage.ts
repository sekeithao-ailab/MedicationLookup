import { type Medication, insertMedicationSchema } from "@shared/schema";
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { parse } from "csv-parse/sync";
import { randomUUID } from "crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export interface IStorage {
  getAllMedications(): Promise<Medication[]>;
  searchMedications(query: string): Promise<Medication[]>;
}

export class MemStorage implements IStorage {
  private medications: Medication[];

  constructor() {
    this.medications = [];
    this.loadMedications();
  }

  private loadMedications() {
    try {
      const csvPath = join(__dirname, "medications.csv");
      const csvContent = readFileSync(csvPath, "utf-8");
      const records = parse(csvContent, {
        columns: true,
        skip_empty_lines: true,
      });

      this.medications = records.map((record: any) => {
        const brandNamesArray = record.brandNames
          .split(",")
          .map((name: string) => name.trim())
          .filter((name: string) => name.length > 0);

        const validatedData = insertMedicationSchema.parse({
          genericName: record.genericName,
          brandNames: brandNamesArray,
          primaryUse: record.primaryUse,
          howToTake: record.howToTake,
          warnings: record.warnings,
          commonSideEffects: record.commonSideEffects,
        });

        return {
          id: randomUUID(),
          ...validatedData,
        };
      });
    } catch (error) {
      console.error("Error loading medications:", error);
      this.medications = [];
    }
  }

  async getAllMedications(): Promise<Medication[]> {
    return this.medications;
  }

  async searchMedications(query: string): Promise<Medication[]> {
    if (!query || query.trim() === "") {
      return [];
    }

    const searchTerm = query.toLowerCase().trim();
    return this.medications.filter((med) => {
      const genericNameMatch = med.genericName.toLowerCase().includes(searchTerm);
      const brandNamesMatch = med.brandNames.some((brand) =>
        brand.toLowerCase().includes(searchTerm)
      );
      return genericNameMatch || brandNamesMatch;
    });
  }
}

export const storage = new MemStorage();
