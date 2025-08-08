import { DataRecord } from "../../models/DataRecord";
import * as fs from "fs/promises";

export class RejectedWriter {
  private readonly lines: string[] = [];

  write(record: DataRecord, error: string) {
    this.lines.push(JSON.stringify({ record, error }));
  }

  async finalize() {
    if (this.lines.length === 0) return;
    await fs.writeFile("src/output/rejected.jsonl", this.lines.join("\n") + "\n");
  }
}