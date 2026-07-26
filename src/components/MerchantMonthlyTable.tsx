import { formatCurrency } from "../lib/format";
import type { MerchantMonthlySummary } from "../lib/types";
import { Pagination, usePaginatedRows } from "./Pagination";

export const MerchantMonthlyTable = ({
  rows
}: {
  rows: MerchantMonthlySummary[];
}) => {
  const pagination = usePaginatedRows(rows);

  return (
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
          {pagination.pageRows.map((row) => (
            <tr key={row.key}>
              <td>{row.periodLabel}</td>
              <td>{formatCurrency(row.totalAmount)}</td>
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
