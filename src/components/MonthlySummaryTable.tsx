import { Link } from "react-router-dom";
import { formatCurrency } from "../lib/format";
import type { MerchantSummary, ViewMode } from "../lib/types";

type MonthlySummaryTableProps = {
  rows: MerchantSummary[];
  viewMode: ViewMode;
  onViewModeChange: (value: ViewMode) => void;
};

export const MonthlySummaryTable = ({
  rows,
  viewMode,
  onViewModeChange
}: MonthlySummaryTableProps) => (
  <section className="panel">
    <div className="panel-header">
      <h2>月内合計</h2>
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
            <th>店名</th>
            <th>合計金額</th>
            <th>件数</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.normalizedMerchant}>
              <td>
                <Link to={`/merchant/${encodeURIComponent(row.normalizedMerchant)}`}>
                  {row.merchant}
                </Link>
              </td>
              <td>{formatCurrency(row.totalAmount)}</td>
              <td>{row.count.toLocaleString("ja-JP")}件</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);
