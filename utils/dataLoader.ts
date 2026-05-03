import * as fs from "fs";
import * as path from "path";

export function loadTestData<T = unknown>(filePath: string): T {
  const absolutePath = path.resolve(process.cwd(), filePath);
  const raw = fs.readFileSync(absolutePath, "utf-8");
  return JSON.parse(raw) as T;
}
