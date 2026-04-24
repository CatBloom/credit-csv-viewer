export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
    maximumFractionDigits: 0
  }).format(value);

export const formatMonthLabel = (month: string) => `${Number(month)}月`;

export const formatDisplayDate = (date: string) => {
  const fullDateMatch = date.match(/^\d{4}\/(\d{1,2})\/(\d{1,2})$/);

  if (fullDateMatch) {
    const [, month, day] = fullDateMatch;
    return `${month.padStart(2, "0")}/${day.padStart(2, "0")}`;
  }

  const shortDateMatch = date.match(/^(\d{1,2})\/(\d{1,2})$/);

  if (shortDateMatch) {
    const [, month, day] = shortDateMatch;
    return `${month.padStart(2, "0")}/${day.padStart(2, "0")}`;
  }

  return date;
};

export const normalizeMerchant = (merchant: string) => merchant.trim();
