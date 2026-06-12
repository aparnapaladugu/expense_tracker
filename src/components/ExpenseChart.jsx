import { PieChart, Pie, Tooltip, Legend, Cell } from "recharts";

function ExpenseChart({ expenses }) {
  console.log(expenses, "expenses");
  const chartData = expenses.reduce((acc, expense) => {
    console.log(acc, "acc", expense, "expense");
    const existingCategory = acc.find((item) => item.name == expense.category);
    if (existingCategory) {
      existingCategory.value += Number(expense.amount);
    } else {
      acc.push({
        name: expense.category,
        value: Number(expense.amount),
      });
    }
    return acc;
  }, []);
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];
  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h2 className="text-2xl font-semibold mb-4">Expense Distribution</h2>
      <PieChart width={400} height={400}>
        <Pie data={chartData} dataKey="value" nameKey="name" outerRadius={100} label>
          {chartData.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

export default ExpenseChart;
