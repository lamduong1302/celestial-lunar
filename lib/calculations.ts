
/**
 * Calculates projected value using compound interest.
 * FV = P * (1 + r)^t
 * @param principal Initial amount
 * @param annualRate Annual return rate (decimal, e.g., 0.05 for 5%)
 * @param years Time horizon
 * @returns Projected Future Value
 */
export const calculateProjectedReturn = (
    principal: number,
    annualRate: number,
    years: number
): number => {
    if (principal < 0 || years < 0) return 0;
    return principal * Math.pow(1 + annualRate, years);
};

export const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
};
