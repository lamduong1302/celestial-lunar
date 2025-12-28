export type AssetClass = 'Savings' | 'Bonds' | 'Index Funds' | 'Crypto';

export interface AssetConfig {
    name: AssetClass;
    riskLevel: 'Low' | 'Medium' | 'High' | 'Extreme';
    volatility: string; // e.g. "Low", "High"
    baseRate: number; // e.g. 0.05
    description: string;
}

export const ASSET_DATA: Record<string, AssetConfig> = {
    savings: {
        name: 'Savings',
        riskLevel: 'Low',
        volatility: 'Very Low',
        baseRate: 0.03, // 3%
        description: 'Secure, low-yield accounts insured by FDIC/NCUA.',
    },
    bonds: {
        name: 'Bonds',
        riskLevel: 'Low',
        volatility: 'Low',
        baseRate: 0.05, // 5%
        description: 'Fixed-income securities representing loans to governments or corps.',
    },
    'index-funds': {
        name: 'Index Funds',
        riskLevel: 'Medium',
        volatility: 'Medium',
        baseRate: 0.08, // 8%
        description: 'Diversified portfolios tracking market indices like S&P 500.',
    },
    crypto: {
        name: 'Crypto',
        riskLevel: 'Extreme',
        volatility: 'High',
        baseRate: 0.15, // 15% (Optimistic avg)
        description: 'Digital currencies secured by cryptography, highly volatile.',
    },
};
