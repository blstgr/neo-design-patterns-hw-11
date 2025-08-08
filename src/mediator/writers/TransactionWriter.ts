import { TransactionRecord } from "../../models/DataRecord";
import * as fs from "fs/promises";

export class TransactionWriter {
  private readonly lines: string[] = ["timestamp,amount,currency"];

  write(record: TransactionRecord) {
    const line = `${record.timestamp},${record.amount},${record.currency}`;
    this.lines.push(line);
  }

  async finalize() {
    if (this.lines.length <= 1) return; // only header exists
    await fs.writeFile("src/output/transactions.csv", this.lines.join("\n") + "\n");
  }
}