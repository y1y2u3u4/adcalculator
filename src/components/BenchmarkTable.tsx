import { platformBenchmarks, industryBenchmarks } from "@/lib/benchmarks";

export function PlatformBenchmarkTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-3 font-medium text-text-dim">
              Platform
            </th>
            <th className="text-left py-3 px-3 font-medium text-text-dim">
              Avg CPM
            </th>
            <th className="text-left py-3 px-3 font-medium text-text-dim">
              CPM Range
            </th>
            <th className="text-left py-3 px-3 font-medium text-text-dim hidden md:table-cell">
              Avg CPC
            </th>
            <th className="text-left py-3 px-3 font-medium text-text-dim hidden lg:table-cell">
              Notes
            </th>
          </tr>
        </thead>
        <tbody>
          {platformBenchmarks.map((b) => (
            <tr
              key={b.platform}
              className="border-b border-border-light hover:bg-card-hover transition-colors"
            >
              <td className="py-3 px-3 font-medium text-text">{b.platform}</td>
              <td className="py-3 px-3 text-text-bright font-semibold">
                ${b.avgCPM.toFixed(2)}
              </td>
              <td className="py-3 px-3 text-text-dim">{b.cpmRange}</td>
              <td className="py-3 px-3 text-text-dim hidden md:table-cell">
                {b.avgCPC}
              </td>
              <td className="py-3 px-3 text-text-dim text-xs hidden lg:table-cell">
                {b.notes}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function IndustryBenchmarkTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-3 font-medium text-text-dim">
              Industry
            </th>
            <th className="text-left py-3 px-3 font-medium text-text-dim">
              Avg CPM
            </th>
            <th className="text-left py-3 px-3 font-medium text-text-dim">
              Avg CPC
            </th>
            <th className="text-left py-3 px-3 font-medium text-text-dim">
              Avg ROAS
            </th>
          </tr>
        </thead>
        <tbody>
          {industryBenchmarks.map((b) => (
            <tr
              key={b.industry}
              className="border-b border-border-light hover:bg-card-hover transition-colors"
            >
              <td className="py-3 px-3 font-medium text-text">{b.industry}</td>
              <td className="py-3 px-3 text-text-dim">{b.avgCPM}</td>
              <td className="py-3 px-3 text-text-dim">{b.avgCPC}</td>
              <td className="py-3 px-3 text-text-bright font-semibold">
                {b.avgROAS}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
