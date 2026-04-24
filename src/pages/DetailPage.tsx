import { useEffect, useState } from "react";
import { CompositionChart } from "../components/Charts";
import { DetailFilters } from "../components/DetailFilters";
import { MonthlySummaryTable } from "../components/MonthlySummaryTable";
import { SummaryCards } from "../components/SummaryCards";
import { TransactionTable } from "../components/TransactionTable";
import {
  buildPieData,
  filterTransactions,
  summarizeMerchants,
  summarizePeriod
} from "../lib/selectors";
import type { AppData, ViewMode } from "../lib/types";

export const DetailPage = ({ data }: { data: AppData }) => {
  const [selectedYear, setSelectedYear] = useState(data.latestPeriod.year);
  const [selectedMonth, setSelectedMonth] = useState(data.latestPeriod.month);
  const [merchantFilter, setMerchantFilter] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("detail");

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
  const monthlySummaryRows = summarizeMerchants(rows);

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
      {viewMode === "detail" ? (
        <TransactionTable
          rows={rows}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />
      ) : (
        <MonthlySummaryTable
          rows={monthlySummaryRows}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />
      )}
    </div>
  );
};
