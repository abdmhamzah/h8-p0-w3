import { describe, expect, it } from "vitest";

export function countWords(str: string): number {
    if (str.trim() === "") {
        return 0;
    }
    return str.trim().split(/\s+/).length; // regex to handle multiple spaces
}  

describe("Count words in a string", () => {
    it("should return the correct word count for a given string", () => {
        expect(countWords("Hello world")).toBe(2);
        expect(countWords("This is a test")).toBe(4);
        expect(countWords("")).toBe(0);
        expect(countWords("One word")).toBe(2);
        expect(countWords("Multiple   spaces")).toBe(2); // Should handle multiple spaces
    });
});