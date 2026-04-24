import {
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { formatCurrency } from "../lib/format";

const PIE_COLORS = [
  "#0f766e",
  "#1d4ed8",
  "#b45309",
  "#be123c",
  "#4338ca",
  "#047857",
  "#334155",
  "#7c2d12",
  "#4c1d95",
  "#9a3412",
  "#525252"
];

export const TrendChart = ({
  title,
  data
}: {
  title: string;
  data: Array<{ label: string; amount: number }>;
}) => (
  <section className="panel chart-panel">
    <div className="panel-header">
      <h2>{title}</h2>
    </div>
    <div className="chart-wrap">
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data}>
          <XAxis dataKey="label" interval={0} padding={{ left: 20, right: 20 }} />
          <YAxis tickFormatter={(value) => `${Math.round(value / 1000)}k`} />
          <Tooltip formatter={(value: number) => formatCurrency(value)} />
          <Line
            type="monotone"
            dataKey="amount"
            stroke="#ea580c"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </section>
);

export const CompositionChart = ({
  title,
  data
}: {
  title: string;
  data: Array<{ name: string; value: number }>;
}) => (
  <section className="panel chart-panel">
    <div className="panel-header">
      <h2>{title}</h2>
    </div>
    <div className="chart-wrap chart-wrap-pie">
      <div className="pie-canvas">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={122}
              innerRadius={66}
              paddingAngle={2}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`${entry.name}-${index}`}
                  fill={PIE_COLORS[index % PIE_COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip formatter={(value: number) => formatCurrency(value)} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="legend-list">
        {data.map((entry) => (
          <div key={entry.name} className="legend-row">
            <span>{entry.name}</span>
            <strong>{formatCurrency(entry.value)}</strong>
          </div>
        ))}
      </div>
    </div>
  </section>
);
