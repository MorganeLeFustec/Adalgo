import { vitest, test, expect } from "vitest";
import { analyze_text } from "./12-analyse_text.js";

test("la fonction compte bien les différents éléments", () => {
    expect(analyze_text("Hello world.")).toEqual({ letters: 10, words: 2, sentences: 1 });
    expect(analyze_text("Hello world. How are you?")).toEqual({ letters: 19, words: 5, sentences: 2 });
    expect(analyze_text("")).toEqual({ letters: 0, words: 0, sentences: 0 });
})