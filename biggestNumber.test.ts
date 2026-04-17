import { describe, expect, it } from "vitest";

function findTwoBiggestNumbers(input: number): number {
    const digits = input.toString().split('').map(Number);
    const sortedDigits = digits.sort((a, b) => b - a); // Sort in descending order
    const biggestNumber = parseInt(sortedDigits.slice(0, 2).join(''), 10); // Take the two biggest digits and form a number
    return biggestNumber;
}

describe("Find the two biggest digits in a number and form the biggest possible number", () => {
    it("should return the biggest possible number formed by the two biggest digits", () => {
        expect(findTwoBiggestNumbers(12345)).toBe(54);
        expect(findTwoBiggestNumbers(987654321)).toBe(98);
        expect(findTwoBiggestNumbers(111)).toBe(11);
        expect(findTwoBiggestNumbers(0)).toBe(0);
        expect(findTwoBiggestNumbers(5)).toBe(5); // Only one digit, should return that digit
    });
});