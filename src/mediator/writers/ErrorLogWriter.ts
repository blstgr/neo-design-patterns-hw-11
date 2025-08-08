import { SystemErrorRecord } from "../../models/DataRecord";
import * as fs from "fs/promises";

export class ErrorLogWriter {
  private readonly lines: string[] = [];

  write(record: SystemErrorRecord) {
    this.lines.push(JSON.stringify(record));
  }

  async finalize() {
    if (this.lines.length === 0) return;
    await fs.writeFile("src/output/errors.jsonl", this.lines.join("\n") + "\n");
  }
}