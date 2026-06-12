import ExpenseItem from "./ExpenseItem";

function ExpenseList({ expenses, deleteExpense }) {
  return <div className="mt-6 space-y-4">{expenses.length > 0 ? expenses.map((expense) => <ExpenseItem key={expense.id} expense={expense} deleteExpense={deleteExpense} />) : <div className="bg-white p-5 rounded-xl shadow text-center">No Expenses Found</div>}</div>;
}

export default ExpenseList;
