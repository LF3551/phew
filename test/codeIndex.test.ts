import { expect, test } from "vitest";
import { CodeIndex } from "../src/core/codeIndex";

test("a limit below one returns no hits", () => {
  const index = new CodeIndex();
  index.setFile("src/parser.ts", "stamp-1", "export function parse(input: string) {\n  return input.trim();\n}\n");
  expect(index.search("parse", 1).length).toBe(1);
  expect(index.search("parse", 0)).toEqual([]);
  expect(index.search("parse", -2)).toEqual([]);
});
