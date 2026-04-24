import { describe, expect, it } from "vitest";
import { buildPeriodIndex, parseCsvText, parseFilenamePeriod, splitCsvLine } from "../src/lib/csv";
import {
  buildYearlyTrend,
  compareTransactionDateAsc,
  filterTransactions,
  summarizeMerchants
} from "../src/lib/selectors";

describe("csv helpers", () => {
  it("parses filename periods from YYYYMM.csv only", () => {
    expect(parseFilenamePeriod("../../data/202605.csv")).toEqual({
      year: "2026",
      month: "05"
    });
    expect(parseFilenamePeriod("../../data/readme.txt")).toBeNull();
  });

  it("splits csv lines with quoted commas", () => {
    expect(splitCsvLine('2026/4/1,"A,B",x,x,,\'26/05,500,500')).toEqual([
      "2026/4/1",
      "A,B",
      "x",
      "x",
      "",
      "'26/05",
      "500",
      "500"
    ]);
  });

  it("creates transactions from valid rows and skips invalid ones", () => {
    const rows = parseCsvText(
      "202605.csv",
      { year: "2026", month: "05" },
      ["2026/4/1,店A,x,x,,'26/05,500,500", ",店B,x,x,,'26/05,500,500"].join("\n")
    );

    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      date: "2026/4/1",
      merchant: "店A",
      amount: 500,
      year: "2026",
      month: "05"
    });
  });

  it("builds years and months in ascending order and latest period", () => {
    const index = buildPeriodIndex([
      { year: "2026", month: "05" },
      { year: "2025", month: "12" },
      { year: "2026", month: "01" }
    ]);

    expect(index.years).toEqual(["2025", "2026"]);
    expect(index.monthsByYear["2026"]).toEqual(["01", "05"]);
    expect(index.latestPeriod).toEqual({ year: "2026", month: "05" });
  });
});

describe("selectors", () => {
  const rows = parseCsvText(
    "202605.csv",
    { year: "2026", month: "05" },
    [
      "2026/4/1,店A,x,x,,'26/05,500,500",
      "2026/4/2, 店A ,x,x,,'26/05,700,700",
      "2026/4/3,店B,x,x,,'26/05,300,300"
    ].join("\n")
  );

  it("filters by year, month, and trimmed exact merchant name", () => {
    const filtered = filterTransactions(rows, "2026", "05", "店A");
    expect(filtered).toHaveLength(2);
  });

  it("summarizes merchants by normalized name", () => {
    const summary = summarizeMerchants(rows);
    expect(summary[0]).toMatchObject({
      normalizedMerchant: "店A",
      totalAmount: 1200,
      count: 2
    });
  });

  it("fills missing months with zero for yearly trend", () => {
    const trend = buildYearlyTrend(rows, "2026");
    expect(trend).toHaveLength(12);
    expect(trend[4].amount).toBe(1500);
    expect(trend[0].amount).toBe(0);
  });

  it("sorts transaction dates by actual calendar order", () => {
    const dates = [
      { date: "2026/4/11" },
      { date: "2026/4/1" },
      { date: "2026/4/2" },
      { date: "2026/4/10" }
    ];

    expect(dates.sort(compareTransactionDateAsc)).toEqual([
      { date: "2026/4/1" },
      { date: "2026/4/2" },
      { date: "2026/4/10" },
      { date: "2026/4/11" }
    ]);
  });
});
