import { describe, expect, it } from 'vitest';

type Person = [string, string, string, string, string];

const input: Person[] = [
    ["0001", "Roman Alamsyah", "Bandar Lampung", "21/05/1989", "Membaca"],
    ["0002", "Dika Sembiring", "Medan", "10/10/1992", "Bermain Gitar"],
    ["0003", "Winona", "Ambon", "25/12/1965", "Memasak"],
    ["0004", "Bintang Senjaya", "Martapura", "6/4/1970", "Berkebun"]
];

export function buildProfile(input: Person): string {
    const [id, name, birthplace, dateOfBirth, hobby] = input;

    return `ID: ${id}
            Full Name: ${name}
            Birthplace: ${birthplace}
            Date of Birth: ${dateOfBirth}
            Hobby: ${hobby}
            `;
}

describe('Array of user data', () => {
    it('should have the correct length', () => {
        expect(input.length).toBe(4);
    });

    it('should contain the correct user data', () => {
        expect(input[0]).toEqual(["0001", "Roman Alamsyah", "Bandar Lampung", "21/05/1989", "Membaca"]);
        expect(input[1]).toEqual(["0002", "Dika Sembiring", "Medan", "10/10/1992", "Bermain Gitar"]);
        expect(input[2]).toEqual(["0003", "Winona", "Ambon", "25/12/1965", "Memasak"]);
        expect(input[3]).toEqual(["0004", "Bintang Senjaya", "Martapura", "6/4/1970", "Berkebun"]);
    });

    it('should return correct user data when the input inserted to a function', () => {
        expect(buildProfile(input[0]!)).toBe(`ID: 0001
            Full Name: Roman Alamsyah
            Birthplace: Bandar Lampung
            Date of Birth: 21/05/1989
            Hobby: Membaca
            `);
        expect(buildProfile(input[1]!)).toBe(`ID: 0002
            Full Name: Dika Sembiring
            Birthplace: Medan
            Date of Birth: 10/10/1992
            Hobby: Bermain Gitar
            `);
        expect(buildProfile(input[2]!)).toBe(`ID: 0003
            Full Name: Winona
            Birthplace: Ambon
            Date of Birth: 25/12/1965
            Hobby: Memasak
            `);
        expect(buildProfile(input[3]!)).toBe(`ID: 0004
            Full Name: Bintang Senjaya
            Birthplace: Martapura
            Date of Birth: 6/4/1970
            Hobby: Berkebun
            `); 

    });
});