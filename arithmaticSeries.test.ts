import { describe, expect, it } from "vitest"; 

function findArithmaticSeries(numbers: number[]): boolean {
    if (numbers.length < 2) {
        return true; // An array with 0 or 1 element is considered an arithmetic series
    }
    const difference = numbers[1]! - numbers[0]!;
    let isArithmetic = true;

    numbers.forEach((number, index) => {
        if (index == 0) return; // Skip the first element
    
        if (number - numbers[index - 1]! !== difference) {
            isArithmetic = false;
        }  
    });
    return isArithmetic;
}

describe("arithmaticSeries", () => {
    it("should return the nth term of the arithmetic series", () => {
        expect(findArithmaticSeries([1, 3, 5, 7])).toBe(true);
        expect(findArithmaticSeries([2, 4, 6, 8])).toBe(true);
        expect(findArithmaticSeries([1, 2, 4, 7])).toBe(false);
        expect(findArithmaticSeries([5, 10, 15, 20])).toBe(true);
        expect(findArithmaticSeries([3, 6, 9, 12])).toBe(true);
        expect(findArithmaticSeries([1, 4, 7, 10])).toBe(true);
        expect(findArithmaticSeries([2, 5, 8, 11])).toBe(true);
        expect(findArithmaticSeries([1, 3, 6, 10])).toBe(false);
    });

    it("should return true for an array with less than 2 elements", () => {
        expect(findArithmaticSeries([])).toBe(true);
        expect(findArithmaticSeries([5])).toBe(true);
    });
});