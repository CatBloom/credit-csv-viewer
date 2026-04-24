import { useEffect, useState } from "react";
import { CompositionChart } from "../components/Charts";
import { DetailFilters } from "../components/DetailFilters";
import { SummaryCards } from "../components/SummaryCards";
import { TransactionTable } from "../components/TransactionTable";
import { buildPieData, filterTransactions, summarizePeriod } from "../lib/selectors";
import type { AppData } from "../lib/types";

export const DetailPage = ({ data }: { data: AppData }) => {
  const [selectedYear, setSelectedYear] = useState(data.latestPeriod.year);
  const [selectedMonth, setSelectedMonth] = useState(data.latestPeriod.month);
  const [merchantFilter, setMerchantFilter] = useState("");

  const months = data.monthsByYear[selectedYear] ?? [];

  useEffect(() => {
    if (!months.includes(selectedMonth)) {
      setSelectedMonth(months.at(-1) ?? selectedMonth);
    }
  }, [months, selectedMonth]);

  const rows = filterTransactions(
    data.transactions,
    selectedYear,
    selectedMonth,
    merchantFilter
  );
  const summary = summarizePeriod(rows);
  const pieData = buildPieData(rows);

  return (
    <div className="page-stack">
      <DetailFilters
        years={data.years}
        months={months}
        selectedYear={selectedYear}
        selectedMonth={selectedMonth}
        merchantFilter={merchantFilter}
        onYearChange={setSelectedYear}
        onMonthChange={setSelectedMonth}
        onMerchantChange={setMerchantFilter}
      />
      <SummaryCards totalAmount={summary.totalAmount} count={summary.count} />
      <CompositionChart title="月内の構成比" data={pieData} />
      <TransactionTable rows={rows} />
    </div>
  );
};
