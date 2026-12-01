import { describe, it, expect } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../src/error.msg";

describe("test for sayHello function with differnt values", () => {
  it("should return 'hello BOB' when called with 'bob' as an argument", () => {
    const r = sayHello("bob");
    expect(r).toBe("Hello BOB");
  });
  it("should return an error if called with a boolean value", () => {
    expect(() => sayHello(true)).toThrow("name needs to be type of a string");
  });

  it.each([
    [12, "a number"],
    [true, "boolean"],
    [null, "null was passed"],
    [{ name: "bob" }, "an object"],
    [["bob", "mary"], "an array"],
  ])(
    "throws error when %s is passed",
    (input: unknown, description: string) => {
      expect(() => sayHello(input)).toThrow(ERROR_MESSAGES.stringError);
    },
  );
});
