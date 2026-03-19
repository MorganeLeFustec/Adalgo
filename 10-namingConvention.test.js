import {expect, test} from "vitest";
import { toCamelCase, toSnakeCase } from "./10-namingConventions.js";

test("simple cases fir the toCamelCase function", () => {
    expect(toCamelCase("to_snake_case")).toBe("toSnakeCase");
    expect(toCamelCase("attention_au_chameau")).toBe("attentionAuChameau");
    expect(toCamelCase("attention_au_serpent")).toBe("attentionAuSerpent");
})

test("Some simple cases for the toSnakeCase function", () => {
    expect(toSnakeCase("test")).toBe("test");
    expect(toSnakeCase("toSnakeCase")).toBe("to_snake_case");
    expect(toSnakeCase("myFunction")).toBe("my_function");
    expect(toSnakeCase("anotherFunction")).toBe("another_function");
});