// CPM = (Total Cost / Impressions) × 1000
export function calculateCPM(cost: number, impressions: number): number {
  if (impressions <= 0) return 0;
  return (cost / impressions) * 1000;
}

// Cost = (CPM × Impressions) / 1000
export function calculateCostFromCPM(cpm: number, impressions: number): number {
  return (cpm * impressions) / 1000;
}

// Impressions = (Cost / CPM) × 1000
export function calculateImpressions(cost: number, cpm: number): number {
  if (cpm <= 0) return 0;
  return (cost / cpm) * 1000;
}

// ROAS = Revenue / Ad Spend
export function calculateROAS(revenue: number, adSpend: number): number {
  if (adSpend <= 0) return 0;
  return revenue / adSpend;
}

// Revenue = ROAS × Ad Spend
export function calculateRevenue(roas: number, adSpend: number): number {
  return roas * adSpend;
}

// Ad Spend = Revenue / ROAS
export function calculateAdSpend(revenue: number, roas: number): number {
  if (roas <= 0) return 0;
  return revenue / roas;
}

// Break-even ROAS = Selling Price / (Selling Price - Total Costs)
// Where Total Costs = COGS + Shipping + Transaction Fees + Other
export function calculateBreakevenROAS(
  sellingPrice: number,
  cogs: number,
  shipping: number,
  transactionFees: number,
  otherCosts: number
): { breakevenROAS: number; profitMargin: number; totalCosts: number } {
  const totalCosts = cogs + shipping + transactionFees + otherCosts;
  const profit = sellingPrice - totalCosts;

  if (profit <= 0) {
    return { breakevenROAS: Infinity, profitMargin: 0, totalCosts };
  }

  const breakevenROAS = sellingPrice / profit;
  const profitMargin = (profit / sellingPrice) * 100;

  return { breakevenROAS, profitMargin, totalCosts };
}

// Format number with commas
export function formatNumber(n: number, decimals = 2): string {
  if (!isFinite(n)) return "N/A";
  return n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

// Format currency
export function formatCurrency(n: number): string {
  if (!isFinite(n)) return "N/A";
  return "$" + formatNumber(n);
}

// Rate CPM against benchmarks
export type Rating = "good" | "average" | "poor";

export function rateCPM(cpm: number): { rating: Rating; label: string } {
  if (cpm <= 5) return { rating: "good", label: "Below Average — Great!" };
  if (cpm <= 15) return { rating: "average", label: "Average" };
  return { rating: "poor", label: "Above Average — High" };
}

// Rate ROAS
export function rateROAS(roas: number): { rating: Rating; label: string } {
  if (roas >= 8) return { rating: "good", label: "Excellent" };
  if (roas >= 4) return { rating: "good", label: "Good" };
  if (roas >= 1) return { rating: "average", label: "Break-even to Moderate" };
  return { rating: "poor", label: "Losing Money" };
}
