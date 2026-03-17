"use client";

import { useState, useMemo } from "react";
import { calculateBreakevenROAS, formatCurrency, formatNumber } from "@/lib/calculations";

export default function BreakevenRoasCalculator() {
  const [sellingPrice, setSellingPrice] = useState("");
  const [cogs, setCogs] = useState("");
  const [shipping, setShipping] = useState("");
  const [transactionFees, setTransactionFees] = useState("");
  const [otherCosts, setOtherCosts] = useState("");

  const result = useMemo(() => {
    const price = parseFloat(sellingPrice);
    if (!price || price <= 0) return null;

    const cogsVal = parseFloat(cogs) || 0;
    const shippingVal = parseFloat(shipping) || 0;
    const feesVal = parseFloat(transactionFees) || 0;
    const otherVal = parseFloat(otherCosts) || 0;

    return calculateBreakevenROAS(price, cogsVal, shippingVal, feesVal, otherVal);
  }, [sellingPrice, cogs, shipping, transactionFees, otherCosts]);

  const reset = () => {
    setSellingPrice("");
    setCogs("");
    setShipping("");
    setTransactionFees("");
    setOtherCosts("");
  };

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-xl p-6">
        <p className="text-text-dim text-sm mb-5">
          Enter your product economics to find your{" "}
          <strong>minimum ROAS target</strong>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-text mb-1.5">
              Selling Price ($) <span className="text-danger">*</span>
            </label>
            <input
              type="number"
              className="calc-input"
              placeholder="e.g. 49.99"
              value={sellingPrice}
              onChange={(e) => setSellingPrice(e.target.value)}
              min="0"
              step="any"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-1.5">
              Cost of Goods ($)
            </label>
            <input
              type="number"
              className="calc-input"
              placeholder="e.g. 15.00"
              value={cogs}
              onChange={(e) => setCogs(e.target.value)}
              min="0"
              step="any"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-1.5">
              Shipping Cost ($)
            </label>
            <input
              type="number"
              className="calc-input"
              placeholder="e.g. 5.00"
              value={shipping}
              onChange={(e) => setShipping(e.target.value)}
              min="0"
              step="any"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-1.5">
              Transaction Fees ($)
            </label>
            <input
              type="number"
              className="calc-input"
              placeholder="e.g. 1.50"
              value={transactionFees}
              onChange={(e) => setTransactionFees(e.target.value)}
              min="0"
              step="any"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-1.5">
              Other Costs ($)
            </label>
            <input
              type="number"
              className="calc-input"
              placeholder="e.g. 2.00"
              value={otherCosts}
              onChange={(e) => setOtherCosts(e.target.value)}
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-primary font-medium">
                Break-even ROAS
              </p>
              <p className="text-3xl font-bold text-text-bright mt-1">
                {isFinite(result.breakevenROAS)
                  ? `${formatNumber(result.breakevenROAS)}×`
                  : "N/A"}
              </p>
              <p className="text-sm text-text-dim mt-1">
                Your ROAS must exceed this to profit
              </p>
            </div>
            <div>
              <p className="text-sm text-primary font-medium">Profit Margin</p>
              <p className="text-3xl font-bold text-text-bright mt-1">
                {formatNumber(result.profitMargin)}%
              </p>
              <p className="text-sm text-text-dim mt-1">
                Per unit before ad spend
              </p>
            </div>
            <div>
              <p className="text-sm text-primary font-medium">Total Costs</p>
              <p className="text-3xl font-bold text-text-bright mt-1">
                {formatCurrency(result.totalCosts)}
              </p>
              <p className="text-sm text-text-dim mt-1">
                Per unit (excl. ad spend)
              </p>
            </div>
          </div>

          {isFinite(result.breakevenROAS) && (
            <div className="mt-5 bg-white rounded-lg p-4 border border-border-light">
              <p className="text-sm text-text">
                <strong>What this means:</strong> If you sell a product for{" "}
                {formatCurrency(parseFloat(sellingPrice))} with{" "}
                {formatCurrency(result.totalCosts)} in costs, you need a ROAS of
                at least <strong>{formatNumber(result.breakevenROAS)}×</strong>{" "}
                to break even. Any ROAS above this threshold means you&apos;re
                profitable on each sale.
              </p>
            </div>
          )}

          {result.profitMargin <= 0 && (
            <div className="mt-4 bg-danger-bg rounded-lg p-4 border border-[#fecaca]">
              <p className="text-sm text-[#991b1b]">
                <strong>Warning:</strong> Your costs exceed your selling price.
                You cannot profit on this product regardless of advertising
                performance. Consider raising your price or reducing costs.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
