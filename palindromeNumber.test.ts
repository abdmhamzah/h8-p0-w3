import { describe, expect, it } from "vitest";

export function isNumberPalindrome(num: number): boolean {
    const strNum = num.toString();
    const reversedStrNum = strNum.split('').reverse().join('');
    return strNum === reversedStrNum;
}

describe("Validate palindrome numbers", () => {
    it("should return true for palindrome numbers", () => {
        expect(isNumberPalindrome(121)).toBe(true);
        expect(isNumberPalindrome(-121)).toBe(false); // Negative numbers are not palindromes
        expect(isNumberPalindrome(10)).toBe(false); // Numbers ending with 0 are not palindromes unless the number is 0
        expect(isNumberPalindrome(12321)).toBe(true);
        expect(isNumberPalindrome(0)).toBe(true);
    });

    it("should return false for non-palindrome numbers", () => {
        expect(isNumberPalindrome(123)).toBe(false);
        expect(isNumberPalindrome(-123)).toBe(false);
        expect(isNumberPalindrome(100)).toBe(false);
    });
});