"use client";

import { useState, useMemo } from "react";
import {
  calculateROAS,
  calculateRevenue,
  calculateAdSpend,
  formatCurrency,
  formatNumber,
  rateROAS,
} from "@/lib/calculations";

export default function RoasCalculator() {
  const [revenue, setRevenue] = useState("");
  const [adSpend, setAdSpend] = useState("");
  const [roas, setRoas] = useState("");

  const filledCount = [revenue, adSpend, roas].filter((v) => v !== "").length;

  const result = useMemo(() => {
    const rev = parseFloat(revenue);
    const spend = parseFloat(adSpend);
    const roasVal = parseFloat(roas);

    if (filledCount < 2) return null;

    if (revenue && adSpend && !roas) {
      if (rev >= 0 && spend > 0) {
        const calculated = calculateROAS(rev, spend);
        return { type: "roas" as const, value: calculated, label: "ROAS" };
      }
    }
    if (roas && adSpend && !revenue) {
      if (roasVal > 0 && spend > 0) {
        const calculated = calculateRevenue(roasVal, spend);
        return { type: "revenue" as const, value: calculated, label: "Revenue" };
      }
    }
    if (revenue && roas && !adSpend) {
      if (rev > 0 && roasVal > 0) {
        const calculated = calculateAdSpend(rev, roasVal);
        return { type: "adSpend" as const, value: calculated, label: "Ad Spend" };
      }
    }
    return null;
  }, [revenue, adSpend, roas, filledCount]);

  const roasForRating =
    result?.type === "roas" ? result.value : roas ? parseFloat(roas) : null;
  const rating =
    roasForRating && roasForRating > 0 ? rateROAS(roasForRating) : null;

  const reset = () => {
    setRevenue("");
    setAdSpend("");
    setRoas("");
  };

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-xl p-6">
        <p className="text-text-dim text-sm mb-5">
          Enter any <strong>two</strong> values to calculate the third.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-text mb-1.5">
              Revenue ($)
            </label>
            <input
              type="number"
              className="calc-input"
              placeholder="e.g. 5000"
              value={revenue}
              onChange={(e) => setRevenue(e.target.value)}
              min="0"
              step="any"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-1.5">
              Ad Spend ($)
            </label>
            <input
              type="number"
              className="calc-input"
              placeholder="e.g. 1000"
              value={adSpend}
              onChange={(e) => setAdSpend(e.target.value)}
              min="0"
              step="any"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-1.5">
              ROAS (×)
            </label>
            <input
              type="number"
              className="calc-input"
              placeholder="e.g. 5"
              value={roas}
              onChange={(e) => setRoas(e.target.value)}
              min="0"
              step="any"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-5">
          <button
            onClick={reset}
            className="px-4 py-2 text-sm border border-border rounded-lg text-text-dim hover:bg-card-hover transition-colors cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      {result && (
        <div className="result-card">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <p className="text-sm text-primary font-medium">{result.label}</p>
              <p className="text-3xl font-bold text-text-bright mt-1">
                {result.type === "roas"
                  ? `${formatNumber(result.value)}×`
                  : formatCurrency(result.value)}
              </p>
              {result.type === "roas" && (
                <p className="text-sm text-text-dim mt-1">
                  For every $1 spent, you earn{" "}
                  {formatCurrency(result.value)} back
                </p>
              )}
            </div>
            {rating && (
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium badge-${rating.rating}`}
              >
                {rating.label}
              </span>
            )}
          </div>

          {roasForRating && roasForRating > 0 && (
            <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-2">
              <div className="bg-white rounded-lg px-3 py-2 border border-border-light">
                <p className="text-xs text-text-dim">Poor</p>
                <p className="text-sm font-semibold text-danger">&lt; 1×</p>
              </div>
              <div className="bg-white rounded-lg px-3 py-2 border border-border-light">
                <p className="text-xs text-text-dim">Break-even</p>
                <p className="text-sm font-semibold text-warning">1× – 3×</p>
              </div>
              <div className="bg-white rounded-lg px-3 py-2 border border-border-light">
                <p className="text-xs text-text-dim">Good</p>
                <p className="text-sm font-semibold text-success">4× – 7×</p>
              </div>
              <div className="bg-white rounded-lg px-3 py-2 border border-border-light">
                <p className="text-xs text-text-dim">Excellent</p>
                <p className="text-sm font-semibold text-success">8×+</p>
              </div>
            </div>
          )}
        </div>
      )}

      {filledCount >= 3 && (
        <p className="text-sm text-warning">
          Please fill in only two fields. Clear one field to calculate the
          missing value.
        </p>
      )}
    </div>
  );
}
