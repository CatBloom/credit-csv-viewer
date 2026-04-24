import { formatCurrency } from "../lib/format";
import type { MerchantMonthlySummary } from "../lib/types";

export const MerchantMonthlyTable = ({
  rows
}: {
  rows: MerchantMonthlySummary[];
}) => (
  <section className="panel">
    <div className="panel-header">
      <h2>月別合計</h2>
    </div>
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>年月</th>
            <th>合計金額</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key}>
              <td>{row.periodLabel}</td>
              <td>{formatCurrency(row.totalAmount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);
