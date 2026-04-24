export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
    maximumFractionDigits: 0
  }).format(value);

export const formatMonthLabel = (month: string) => `${Number(month)}月`;

export const normalizeMerchant = (merchant: string) => merchant.trim();
