function ExpenseItem({ expense, deleteExpense }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-bold text-lg">{expense.title}</h3>
          <p className="text-gray-500">{expense.category}</p>

          <p className="text-gray-500">{expense.date}</p>
        </div>
        <div className="text-right">
          <h3 className="font-bold text-green-600">₹{expense.amount}</h3>
          <button onClick={() => deleteExpense(expense.id)} className="mt-2 bg-red-500 text-white px-3 py-1 rounded">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ExpenseItem;
