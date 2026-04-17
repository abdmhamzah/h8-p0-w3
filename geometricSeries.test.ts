import { describe, expect, it } from "vitest";

function geometricSeries(numbers: number[]): boolean {
    if (numbers.length < 2) {
        return true; // An array with 0 or 1 element is considered a geometric series
    }
    const ratio = numbers[1]! / numbers[0]!;
    let isGeometric = true;

    numbers.forEach((number, index) => {
        if (index == 0) return; // Skip the first element
    
        if (number / numbers[index - 1]! !== ratio) {
            isGeometric = false;
        }  
    });
    return isGeometric;
}

describe("Geometric Series", () => { 
    it("should return true for a geometric series", () => {
        expect(geometricSeries([2, 4, 8, 16])).toBe(true);
        expect(geometricSeries([3, 6, 12, 24])).toBe(true);
        expect(geometricSeries([1, 2, 4, 8])).toBe(true);
        expect(geometricSeries([5, 10, 20, 40])).toBe(true);
    });

    it("should return false for a non-geometric series", () => {
        expect(geometricSeries([1, 3, 5, 7])).toBe(false);
        expect(geometricSeries([2, 4, 6, 8])).toBe(false);
        expect(geometricSeries([1, 2, 4, 7])).toBe(false);
        expect(geometricSeries([5, 10, 15, 20])).toBe(false);
    });

    it("should return true for an array with less than 2 elements", () => {
        expect(geometricSeries([])).toBe(true);
        expect(geometricSeries([5])).toBe(true);
    });
});