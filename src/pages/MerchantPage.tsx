import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { MerchantMonthlyTable } from "../components/MerchantMonthlyTable";
import { TrendChart } from "../components/Charts";
import { SummaryCards } from "../components/SummaryCards";
import {
  buildMerchantTrendAll,
  buildMerchantTrendYear,
  compareTransactionDateAsc,
  summarizeMerchantByMonth,
  summarizePeriod
} from "../lib/selectors";
import type { AppData } from "../lib/types";

export const MerchantPage = ({ data }: { data: AppData }) => {
  const params = useParams();
  const merchant = params.merchant ? decodeURIComponent(params.merchant) : "";
  const [mode, setMode] = useState<"all" | "year">("all");
  const [selectedYear, setSelectedYear] = useState(data.latestPeriod.year);

  const rows = useMemo(
    () =>
      data.transactions
        .filter((transaction) => transaction.normalizedMerchant === merchant)
        .sort(compareTransactionDateAsc),
    [data.transactions, merchant]
  );

  const summary = summarizePeriod(rows);
  const monthlyRows = summarizeMerchantByMonth(rows);
  const displayName = rows[0]?.merchant.trim() ?? merchant;
  const trend =
    mode === "all"
      ? buildMerchantTrendAll(data.transactions, merchant)
      : buildMerchantTrendYear(data.transactions, merchant, selectedYear);

  return (
    <div className="page-stack">
      <section className="panel">
        <div className="panel-header">
          <h1>{displayName}</h1>
        </div>
        <div className="segmented">
          <button
            className={mode === "all" ? "active" : ""}
            type="button"
            onClick={() => setMode("all")}
          >
            全期間
          </button>
          <button
            className={mode === "year" ? "active" : ""}
            type="button"
            onClick={() => setMode("year")}
          >
            年指定
          </button>
          {mode === "year" ? (
            <select value={selectedYear} onChange={(event) => setSelectedYear(event.target.value)}>
              {data.years.map((year) => (
                <option key={year} value={year}>
                  {year}年
                </option>
              ))}
            </select>
          ) : null}
        </div>
      </section>
      <SummaryCards totalAmount={summary.totalAmount} count={summary.count} />
      <TrendChart
        title={mode === "all" ? "月ごとの金額推移" : `${selectedYear}年の月ごとの金額推移`}
        data={trend}
      />
      <MerchantMonthlyTable rows={monthlyRows} />
    </div>
  );
};
