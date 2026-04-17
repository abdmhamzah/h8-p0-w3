import { describe, expect, it } from 'vitest';

function isPalindrome(str: string): boolean {
    const cleanedStr = str.replace(/[^a-zA-Z0-9]/g, '').toLowerCase(); // regex to remove non-alphanumeric characters and convert to lowercase
    const reversedStr = cleanedStr.split('').reverse().join('');
    return cleanedStr === reversedStr;
}

describe('Validate palindrome words', () => {
    it('should return true for palindrome words', () => {
        expect(isPalindrome('madam')).toBe(true);
        expect(isPalindrome('racecar')).toBe(true);
        expect(isPalindrome('level')).toBe(true);
        expect(isPalindrome('katak')).toBe(true);
        expect(isPalindrome('civic')).toBe(true);
        expect(isPalindrome('kasur rusak')).toBe(true);
    });

    it('should return false for non-palindrome words', () => {
        expect(isPalindrome('hello')).toBe(false);
        expect(isPalindrome('world')).toBe(false);
        expect(isPalindrome('palindrome')).toBe(false);
        expect(isPalindrome('blanket')).toBe(false);
        expect(isPalindrome('mister')).toBe(false);
    });

    it('should return true for empty string', () => {
        expect(isPalindrome('')).toBe(true);
    });

    it('should return true for single character strings', () => {
        expect(isPalindrome('a')).toBe(true);
        expect(isPalindrome('z')).toBe(true);
    });
});