import { useState } from "react";

function ExpenseForm({ addExpenses }) {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    date: "",
    category: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.amount || !formData.date || !formData.category) {
      return;
    }
    addExpenses(formData);
    setFormData({
      title: "",
      amount: "",
      date: "",
      category: "",
    });
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="bg-white p-5 rounded-xl shadow">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" value={formData.title} placeholder="Expense Title" onChange={handleChange} name="title" className="border p-3 rounded-lg"></input>
          <input type="number" value={formData.amount} placeholder="Amount" onChange={handleChange} name="amount" className="border p-3 rounded-lg"></input>
          <select className="border p-3 rounded-lg" name="category" value={formData.category} onChange={handleChange}>
            <option value="">Select Category</option>
            <option value="food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
            <option value="Bills">Bills</option>
          </select>
          <input value={formData.date} name="date" onChange={handleChange} type="date" className="border p-3 rounded-lg"></input>
          <button className="mt-4 bg-blue-500 text-white px-5 py-2 rounded-lg">Add Expense</button>
        </div>
      </form>
    </div>
  );
}

export default ExpenseForm;
