import { describe, expect, it } from "vitest";

function multiplyOthersThanItsIndex(numbers: number[]): number[] {
    return numbers.map((_, index) => {
        return numbers.reduce((acc, num, i) => {
            if (i !== index) {
                return acc * num;
            }
            return acc;
        }, 1);
    });
}

describe("multiplyOthersThanItsIndex", () => {
    it("should return an array where each element is the product of all other elements except itself", () => {
        expect(multiplyOthersThanItsIndex([1, 2, 3])).toEqual([6, 3, 2]);
        expect(multiplyOthersThanItsIndex([4, 5, 6])).toEqual([30, 24, 20]);
        expect(multiplyOthersThanItsIndex([7, 8, 9])).toEqual([72, 63, 56]);
        expect(multiplyOthersThanItsIndex([1, 0, 3])).toEqual([0, 3, 0]);
        expect(multiplyOthersThanItsIndex([2, 2, 2])).toEqual([4, 4, 4]);
    });

    it("should return an empty array for an empty input", () => {
        expect(multiplyOthersThanItsIndex([])).toEqual([]);
    });
});