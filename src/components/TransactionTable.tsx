import { Link } from "react-router-dom";
import { formatCurrency, formatDisplayDate } from "../lib/format";
import type { Transaction } from "../lib/types";

export const TransactionTable = ({
  rows
}: {
  rows: Transaction[];
}) => (
  <section className="panel">
    <div className="panel-header">
      <h2>明細一覧</h2>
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
          {rows.map((row) => (
            <tr key={row.id}>
              <td>{formatDisplayDate(row.date)}</td>
              <td>
                <Link to={`/merchant/${encodeURIComponent(row.normalizedMerchant)}`}>
                  {row.merchant.trim()}
                </Link>
              </td>
              <td>{formatCurrency(row.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);
