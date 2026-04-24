import { useState } from "react";
import { MerchantTable } from "../components/MerchantTable";
import { TrendChart } from "../components/Charts";
import { SummaryCards } from "../components/SummaryCards";
import { buildYearlyTrend, summarizeMerchants, summarizePeriod } from "../lib/selectors";
import type { AppData } from "../lib/types";

export const YearlyPage = ({ data }: { data: AppData }) => {
  const [selectedYear, setSelectedYear] = useState(data.latestPeriod.year);

  const yearlyRows = data.transactions.filter((transaction) => transaction.year === selectedYear);
  const summary = summarizePeriod(yearlyRows);
  const trend = buildYearlyTrend(data.transactions, selectedYear);
  const merchantRows = summarizeMerchants(yearlyRows);

  return (
    <div className="page-stack">
      <section className="panel">
        <div className="filters">
          <label>
            年
            <select value={selectedYear} onChange={(event) => setSelectedYear(event.target.value)}>
              {data.years.map((year) => (
                <option key={year} value={year}>
                  {year}年
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>
      <SummaryCards totalAmount={summary.totalAmount} count={summary.count} />
      <TrendChart title="月別合計" data={trend} />
      <MerchantTable rows={merchantRows} />
    </div>
  );
};
