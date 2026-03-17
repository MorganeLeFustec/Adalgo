// TODO: test arrayToFrench function with one, two and multiple words
import { test, describe, expect } from "vitest";
import { arrayToFrench } from "./5-arrayToFrench";

describe("arrayToFrench", () => {
    test("if array contains one word, the word is return unchanged", () => {
        expect(arrayToFrench(["un"])).toBe("un");
    });
    test("if array contains two words, the words are linked with 'et'", () => {
        expect(arrayToFrench(["un","deux"])).toBe("un et deux");
    });
    test("if array contains more words, they are linked with a comma except for the last two words linked with 'et'", () => {
        expect(arrayToFrench(["un", "deux", "trois"])).toBe("un, deux et trois");
    })
})