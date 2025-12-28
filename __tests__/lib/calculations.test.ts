import { calculateProjectedReturn } from '@/lib/calculations';

describe('calculateProjectedReturn', () => {
    it('calculates correct compound interest (Savings)', () => {
        // 1000 * (1 + 0.05)^10
        // 1.05^10 ~ 1.62889
        // 1628.89
        const result = calculateProjectedReturn(1000, 0.05, 10);
        expect(result).toBeCloseTo(1628.89, 1);
    });

    it('calculates correct compound interest (Crypto)', () => {
        // 1000 * (1 + 0.15)^5
        // 1.15^5 ~ 2.01136
        // 2011.36
        const result = calculateProjectedReturn(1000, 0.15, 5);
        expect(result).toBeCloseTo(2011.36, 1);
    });

    it('returns principal if years is 0', () => {
        expect(calculateProjectedReturn(5000, 0.10, 0)).toBe(5000);
    });

    it('returns 0 if principal is negative', () => {
        expect(calculateProjectedReturn(-100, 0.05, 10)).toBe(0);
    });

    it('returns 0 if years is negative', () => {
        expect(calculateProjectedReturn(1000, 0.05, -5)).toBe(0);
    });
});
