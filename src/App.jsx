import { useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import ExpenseChart from "./components/ExpenseChart";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });
  function addExpenses(data) {
    const newExpense = {
      ...data,
      id: Date.now(),
    };
    setExpenses((prev) => [newExpense, ...prev]);
  }

  function deleteExpense(id) {
    setExpenses((prev) => prev.filter((expense) => expense.id != id));
  }

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const totalExpense = expenses.reduce((total, item) => total + Number(item.amount), 0);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">Expense Tracker</h1>
        <ExpenseForm addExpenses={addExpenses} />
        <div className="bg-white p-4 rounded-xl shadow mt-6">
          <h2 className="text-xl font-bold">Total Expense: ₹{totalExpense}</h2>
        </div>
        <ExpenseChart expenses={expenses} />
        <ExpenseList expenses={expenses} deleteExpense={deleteExpense} />
      </div>
    </div>
  );
}

export default App;
