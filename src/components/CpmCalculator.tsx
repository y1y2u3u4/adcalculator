"use client";

import { useState, useMemo } from "react";
import {
  calculateCPM,
  calculateCostFromCPM,
  calculateImpressions,
  formatCurrency,
  formatNumber,
  rateCPM,
} from "@/lib/calculations";
import { platformBenchmarks } from "@/lib/benchmarks";

export default function CpmCalculator() {
  const [totalCost, setTotalCost] = useState("");
  const [impressions, setImpressions] = useState("");
  const [cpm, setCpm] = useState("");

  const filledCount = [totalCost, impressions, cpm].filter((v) => v !== "").length;

  const result = useMemo(() => {
    const cost = parseFloat(totalCost);
    const imp = parseFloat(impressions);
    const cpmVal = parseFloat(cpm);

    if (filledCount < 2) return null;

    if (totalCost && impressions && !cpm) {
      if (cost > 0 && imp > 0) {
        const calculated = calculateCPM(cost, imp);
        return { type: "cpm" as const, value: calculated, label: "CPM" };
      }
    }
    if (cpm && impressions && !totalCost) {
      if (cpmVal > 0 && imp > 0) {
        const calculated = calculateCostFromCPM(cpmVal, imp);
        return { type: "cost" as const, value: calculated, label: "Total Cost" };
      }
    }
    if (totalCost && cpm && !impressions) {
      if (cost > 0 && cpmVal > 0) {
        const calculated = calculateImpressions(cost, cpmVal);
        return {
          type: "impressions" as const,
          value: calculated,
          label: "Impressions",
        };
      }
    }
    return null;
  }, [totalCost, impressions, cpm, filledCount]);

  const cpmForRating = result?.type === "cpm" ? result.value : cpm ? parseFloat(cpm) : null;
  const rating = cpmForRating && cpmForRating > 0 ? rateCPM(cpmForRating) : null;

  const reset = () => {
    setTotalCost("");
    setImpressions("");
    setCpm("");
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
              Total Ad Spend ($)
            </label>
            <input
              type="number"
              className="calc-input"
              placeholder="e.g. 500"
              value={totalCost}
              onChange={(e) => setTotalCost(e.target.value)}
              min="0"
              step="any"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-1.5">
              Impressions
            </label>
            <input
              type="number"
              className="calc-input"
              placeholder="e.g. 100000"
              value={impressions}
              onChange={(e) => setImpressions(e.target.value)}
              min="0"
              step="any"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-1.5">
              CPM ($)
            </label>
            <input
              type="number"
              className="calc-input"
              placeholder="e.g. 5.00"
              value={cpm}
              onChange={(e) => setCpm(e.target.value)}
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
                {result.type === "impressions"
                  ? formatNumber(result.value, 0)
                  : formatCurrency(result.value)}
              </p>
            </div>
            {rating && (
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium badge-${rating.rating}`}
              >
                {rating.label}
              </span>
            )}
          </div>

          {cpmForRating && cpmForRating > 0 && (
            <div className="mt-5">
              <p className="text-sm font-medium text-text mb-2">
                How does your CPM compare?
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {platformBenchmarks.slice(0, 4).map((b) => (
                  <div
                    key={b.platform}
                    className="bg-white rounded-lg px-3 py-2 border border-border-light"
                  >
                    <p className="text-xs text-text-dim">{b.platform}</p>
                    <p className="text-sm font-semibold text-text">
                      {b.cpmRange}
                    </p>
                  </div>
                ))}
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
