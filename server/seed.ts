import { db } from "./db";
import { medications } from "@shared/schema";
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { parse } from "csv-parse/sync";
import { randomUUID } from "crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function seed() {
  try {
    console.log("Seeding database from CSV...");
    
    const csvPath = join(__dirname, "medications.csv");
    const csvContent = readFileSync(csvPath, "utf-8");
    const records = parse(csvContent, {
      columns: true,
      skip_empty_lines: true,
    });

    const medicationsData = records.map((record: any) => {
      const brandNamesArray = record.brandNames
        .split(",")
        .map((name: string) => name.trim())
        .filter((name: string) => name.length > 0);

      return {
        id: randomUUID(),
        genericName: record.genericName,
        brandNames: brandNamesArray,
        primaryUse: record.primaryUse,
        howToTake: record.howToTake,
        warnings: record.warnings,
        commonSideEffects: record.commonSideEffects,
      };
    });

    await db.delete(medications);
    
    await db.insert(medications).values(medicationsData);

    console.log(`Seeded ${medicationsData.length} medications successfully`);
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}

seed()
  .then(() => {
    console.log("Seeding complete");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exit(1);
  });
