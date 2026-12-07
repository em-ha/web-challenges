import { describe, expect, test } from "vitest";
import { assertValidPassword, validatePassword } from "./validatePassword";

describe("validatePassword", () => {
  test("returns an empty array for a valid password", () => {
    expect(validatePassword("Secret123")).toEqual([]);
  });

  test("reports a password that is too short", () => {
    const errors = validatePassword("Ab1");

    expect(errors).toContain("Password must have at least 8 characters");
  });

  test("accepts a password with exactly 8 characters", () => {
    // TODO: boundary case, use the password "Abcdef12"
    expect((validatePassword("Abcdef12"))).toEqual([]);
  });

  test("reports a password without a digit", () => {
    expect(validatePassword("Secretpassword")).toContain("Password must contain a digit");
  });

  test("reports a password without an uppercase letter", () => {
      expect(validatePassword("secretpassword123")).toContain("Password must contain an uppercase letter");

  });

  test("reports a password with a space", () => {
    expect(validatePassword("Secret password123")).toContain("Password must not contain spaces");
  });

  test("returns all errors at once for a password that breaks every rule", () => {
    // TODO: use the password "a b"
    expect(validatePassword("a b")).toEqual(["Password must have at least 8 characters", "Password must contain a digit", "Password must contain an uppercase letter", "Password must not contain spaces"]);
  });
});

describe("assertValidPassword", () => {
  test("does not throw for a valid password", () => {
    // TODO
    expect(() => assertValidPassword("Secretpassword123")).not.toThrow();
  });

  test("throws an error that lists the broken rules", () => {
    expect(() => assertValidPassword("a b")).toThrow(["Password must have at least 8 characters", "Password must contain a digit", "Password must contain an uppercase letter", "Password must not contain spaces"].join(", "));
  });
});
