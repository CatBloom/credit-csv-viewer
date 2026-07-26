import { Link } from "react-router-dom";
import { formatCurrency, formatDisplayDate } from "../lib/format";
import type { Transaction, ViewMode } from "../lib/types";
import { Pagination, usePaginatedRows } from "./Pagination";

type TransactionTableProps = {
  rows: Transaction[];
  viewMode: ViewMode;
  onViewModeChange: (value: ViewMode) => void;
};

export const TransactionTable = ({
  rows,
  viewMode,
  onViewModeChange
}: TransactionTableProps) => {
  const pagination = usePaginatedRows(rows);

  return (
    <section className="panel">
    <div className="panel-header">
      <h2>明細一覧</h2>
      <div className="segmented">
        <button
          className={viewMode === "detail" ? "active" : ""}
          type="button"
          onClick={() => onViewModeChange("detail")}
        >
          明細
        </button>
        <button
          className={viewMode === "monthly-summary" ? "active" : ""}
          type="button"
          onClick={() => onViewModeChange("monthly-summary")}
        >
          月内合計
        </button>
      </div>
    </div>
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>利用日</th>
            <th>店名</th>
            <th>金額</th>
          </tr>
        </thead>
        <tbody>
          {pagination.pageRows.map((row) => (
            <tr key={row.id}>
              <td>{formatDisplayDate(row.date)}</td>
              <td>
                <Link to={`/merchant/${encodeURIComponent(row.merchantKey)}`}>
                  {row.merchantLabel}
                </Link>
              </td>
              <td>{formatCurrency(row.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <Pagination
      page={pagination.page}
      pageCount={pagination.pageCount}
      totalCount={rows.length}
      start={pagination.start}
      onPageChange={pagination.setPage}
    />
    </section>
  );
};
