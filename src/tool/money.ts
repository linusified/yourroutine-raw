import { formatCurrency } from "react-native-format-currency";

const conversionCache: { [key: string]: number } = {};

export async function getConversionRate(from: string, to: string, date: string = 'latest'): Promise<number> {
    const key = `${from}-${to}-${date}`;
    if (conversionCache[key]) {
        return conversionCache[key];
    }
    try {
        const response = await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${date}/v1/currencies/${from.toLowerCase()}.json`);
        if (!response.ok) {
            throw new Error('Failed to fetch');
        }
        const data = await response.json();
        const rate = data[from.toLowerCase()][to.toLowerCase()];
        conversionCache[key] = rate;
        return rate;
    } catch (error) {
        // Fallback
        try {
            const response = await fetch(`https://${date}.currency-api.pages.dev/v1/currencies/${from.toLowerCase()}.json`);
            const data = await response.json();
            const rate = data[from.toLowerCase()][to.toLowerCase()];
            conversionCache[key] = rate;
            return rate;
        } catch (fallbackError) {
            console.error('Currency conversion failed:', fallbackError);
            return 1; // Default to 1 if conversion fails
        }
    }
}

export function displayMoney(prop: { currency: string, amount: number }) {
    const [_b, _a, valueFormattedWithSymbol] = formatCurrency({ amount: prop.amount, code: prop.currency });
    return valueFormattedWithSymbol;
}

export async function convertAndDisplayMoney(prop: { currency: string, amount: number, targetCurrency: string }) {
    let amount = prop.amount;
    if (prop.currency !== prop.targetCurrency) {
        const rate = await getConversionRate(prop.currency, prop.targetCurrency);
        amount = prop.amount * rate;
    }
    return displayMoney({ currency: prop.targetCurrency, amount });
}