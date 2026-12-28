import { describe, expect, test } from "bun:test";
import { isError } from "../src";

describe("isError", () => {
  test("is function", () => {
    expect(isError).toBeInstanceOf(Function);
  });
});
