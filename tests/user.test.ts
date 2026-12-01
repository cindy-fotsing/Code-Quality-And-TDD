import { describe, it, expect } from "vitest";
import { createUser } from "../src/user";
import { ERROR_MESSAGES } from "../src/error.msg";

describe("user functions", () => {
  it("should return a user with the right shape", () => {
    const newUser = createUser({
      avatar: "somepic.jpeg",
      email: "email@example.com",
      name: "userOne",
    });

    expect(newUser).toMatchObject({
      avatar: "somepic.jpeg",
      email: "email@example.com",
      name: "userOne",
    });
  });

  it("should throw an error when email is undefined", () => {
    expect(() => createUser ({
        avatar: "image.jpeg",
        email: undefined,
        name: "userOne"
    })).toThrow(Error(ERROR_MESSAGES.emailError));
  });
});
