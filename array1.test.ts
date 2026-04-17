import { describe, expect, it } from 'vitest';

function reverseString(str: string): string {
    return str.split('').reverse().join('');
}

describe('reverseString', () => {
    it('should reverse the input string', () => {
        expect(reverseString('hello world!')).toBe('!dlrow olleh');
    });

    it('should return an empty string when input is empty', () => {
        expect(reverseString('')).toBe('');
    });

    it('should handle single character strings', () => {
        expect(reverseString('a')).toBe('a');
    });

    it('should handle palindromic strings', () => {
        expect(reverseString('madam')).toBe('madam');
    });
});