import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";

export type Run = {
  id: string;
  character: string;
  ascension: number;
  mode: string;
  result: "win" | "loss" | "abandoned";
  deck: string[];
  relics: string[];
};

const runsFile = path.join(
  process.cwd(),
  "data",
  "runs.mock.json",
);

export async function getRuns(): Promise<Run[]> {
  const contents = await readFile(
    runsFile,
    "utf8",
  );

  return JSON.parse(contents);
}