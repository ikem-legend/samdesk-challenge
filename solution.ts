import { readFileSync } from "fs";

function parseReports(filename: string): number[][] {
  const text = readFileSync(filename, "utf-8");
  return text
    .trim()
    .split("\n")
    .map((line) => line.split(/\s+/).map(Number));
}

function isSafe(levels: number[]): boolean {
  const diffs = levels.slice(1).map((v, i) => v - levels[i]!);
  const allIncreasing = diffs.every((d) => d >= 1 && d <= 3);
  const allDecreasing = diffs.every((d) => d >= -3 && d <= -1);
  return allIncreasing || allDecreasing;
}

function isSafeDampened(levels: number[]): boolean {
  if (isSafe(levels)) return true;
  for (let i = 0; i < levels.length; i++) {
    const reduced = [...levels.slice(0, i), ...levels.slice(i + 1)];
    if (isSafe(reduced)) return true;
  }
  return false;
}

const filename = process.argv[2] || "input.txt";
const reports = parseReports(filename);

const part1 = reports.filter(isSafe).length;
console.log(`Part 1: ${part1}`);

const part2 = reports.filter(isSafeDampened).length;
console.log(`Part 2: ${part2}`);
