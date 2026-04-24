import { formatCurrency } from "../lib/format";

type SummaryCardsProps = {
  totalAmount: number;
  count: number;
};

export const SummaryCards = ({ totalAmount, count }: SummaryCardsProps) => (
  <section className="summary-grid">
    <article className="summary-card">
      <span>合計金額</span>
      <strong>{formatCurrency(totalAmount)}</strong>
    </article>
    <article className="summary-card">
      <span>件数</span>
      <strong>{count.toLocaleString("ja-JP")}件</strong>
    </article>
  </section>
);
