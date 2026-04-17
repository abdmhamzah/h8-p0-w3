import { describe, expect, it } from "vitest";

function findMean(numbers: number[]): number {
    if (numbers.length === 0) {
        return 0; // Return 0 for an empty array to avoid division by zero
    }
    const sum = numbers.reduce((acc, num) => acc + num, 0);
    return Math.round(sum / numbers.length); // Round to the nearest integer
}

describe("findMean", () => {
    it("should return the mean of the digits in the input number", () => {
        expect(findMean([1, 2, 3, 4, 5])).toBe(3);
        expect(findMean([10, 20, 30])).toBe(20);
        expect(findMean([5, 10, 15])).toBe(10); 
        expect(findMean([1, 2, 3, 4, 5])).toBe(3);
        expect(findMean([3, 5, 7, 5, 3])).toBe(5);
        expect(findMean([6, 5, 4, 7, 3])).toBe(5);
        expect(findMean([1, 3, 3])).toBe(2);
        expect(findMean([7, 7, 7, 7, 7])).toBe(7);
    });

    it("should return 0 for an empty array", () => {
        expect(findMean([])).toBe(0);
    });
});