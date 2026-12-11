import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  LineChart,
  Line
} from "recharts";

const COLORS = [
  "#8b5cf6",
  "#06b6d4",
  "#f59e0b",
  "#ec4899",
  "#10b981",
  "#f97316",
  "#6366f1",
  "#14b8a6",
  "#94a3b8"
];

function Charts({ transactions }) {
  const expenses = transactions.filter(
    (item) => item.type === "expense"
  );

  const categoryMap = {};

  expenses.forEach((item) => {
    categoryMap[item.category] =
      (categoryMap[item.category] || 0) + item.amount;
  });

  const pieData = Object.entries(categoryMap).map(
    ([name, value]) => ({ name, value })
  );

  const incomeTotal = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expenseTotal = expenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const barData = [
    {
      name: "Selected Month",
      Income: incomeTotal,
      Expenses: expenseTotal
    }
  ];

  const dailyMap = {};

  expenses.forEach((item) => {
    dailyMap[item.date] = (dailyMap[item.date] || 0) + item.amount;
  });

  const lineData = Object.entries(dailyMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, amount]) => ({
      date: date.slice(5),
      amount
    }));

  const formatCurrency = (value) =>
    `₹${Number(value).toLocaleString("en-IN")}`;

  return (
    <section className="charts-section">
      <div className="charts-heading">
        <div>
          <p className="section-label">FINANCIAL INSIGHTS</p>
          <h2>Expense Analytics</h2>
        </div>
        <p>Understand where your money goes</p>
      </div>

      <div className="charts-grid">
        <div className="panel chart-panel">
          <h3>Expenses by Category</h3>
          <p className="chart-subtitle">Category-wise breakdown</p>

          {pieData.length === 0 ? (
            <div className="chart-empty">No expense data available</div>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  innerRadius={48}
                  paddingAngle={4}
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip formatter={formatCurrency} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="panel chart-panel">
          <h3>Income vs Expenses</h3>
          <p className="chart-subtitle">Monthly comparison</p>

          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#273449"
                vertical={false}
              />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip formatter={formatCurrency} />
              <Legend />
              <Bar
                dataKey="Income"
                fill="#10b981"
                radius={[7, 7, 0, 0]}
              />
              <Bar
                dataKey="Expenses"
                fill="#f97316"
                radius={[7, 7, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="panel chart-panel line-panel">
          <h3>Daily Expense Trend</h3>
          <p className="chart-subtitle">Expenses recorded each day</p>

          {lineData.length === 0 ? (
            <div className="chart-empty">No daily expense data available</div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={lineData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#273449"
                />
                <XAxis dataKey="date" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip formatter={formatCurrency} />
                <Line
                  type="monotone"
                  dataKey="amount"
                  name="Expenses"
                  stroke="#a78bfa"
                  strokeWidth={3}
                  dot={{ r: 4, fill: "#a78bfa" }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </section>
  );
}

export default Charts;