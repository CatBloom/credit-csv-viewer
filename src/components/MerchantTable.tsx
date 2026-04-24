import { Link } from "react-router-dom";
import { formatCurrency } from "../lib/format";
import type { MerchantSummary } from "../lib/types";

export const MerchantTable = ({ rows }: { rows: MerchantSummary[] }) => (
  <section className="panel">
    <div className="panel-header">
      <h2>店名別累計</h2>
    </div>
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>店名</th>
            <th>累計金額</th>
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
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);
