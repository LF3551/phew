import { expect, test } from "vitest";
import { truncateMiddle } from "../src/core/chat";

test("a limit below the marker keeps no text and does not repeat the whole text", () => {
  const text = "abcdefghijklmnopqrstuvwxyz";
  expect(truncateMiddle(text, 10)).toBe("\n[… 26 characters omitted …]\n");
  expect(truncateMiddle(text, 10)).not.toContain("abc");
});

test("a long text keeps its start and its end", () => {
  const text = `${"a".repeat(100)}${"z".repeat(100)}`;
  const result = truncateMiddle(text, 100);
  expect(result.startsWith("a")).toBe(true);
  expect(result.endsWith("z")).toBe(true);
});
