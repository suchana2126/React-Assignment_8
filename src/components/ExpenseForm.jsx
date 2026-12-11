import { useState } from "react";

const expenseCategories = [
  "Food",
  "Shopping",
  "Transport",
  "Education",
  "Entertainment",
  "Bills",
  "Health",
  "Travel",
  "Other"
];

const incomeCategories = [
  "Salary",
  "Freelance",
  "Business",
  "Investment",
  "Gift",
  "Other"
];

function ExpenseForm({ onAdd }) {
  const [type, setType] = useState("expense");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(
    new Date().toLocaleDateString("en-CA")
  );

  const categories =
    type === "expense" ? expenseCategories : incomeCategories;

  const handleTypeChange = (newType) => {
    setType(newType);
    setCategory(newType === "expense" ? "Food" : "Salary");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0 || !date) {
      alert("Please enter valid transaction details.");
      return;
    }

    onAdd({
      id: Date.now().toString(),
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
      date
    });

    setTitle("");
    setAmount("");
    setType("expense");
    setCategory("Food");
    setDate(new Date().toLocaleDateString("en-CA"));
  };

  return (
    <section className="panel form-panel">
      <div className="panel-heading">
        <div>
          <p className="section-label">NEW TRANSACTION</p>
          <h2>Add Transaction</h2>
        </div>
        <span className="heading-icon">＋</span>
      </div>

      <div className="type-switch">
        <button
          type="button"
          className={type === "expense" ? "active expense-active" : ""}
          onClick={() => handleTypeChange("expense")}
        >
          − Expense
        </button>

        <button
          type="button"
          className={type === "income" ? "active income-active" : ""}
          onClick={() => handleTypeChange("income")}
        >
          + Income
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <label>Transaction Name</label>
        <input
          type="text"
          placeholder="e.g. Grocery shopping"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Amount (₹)</label>
        <input
          type="number"
          placeholder="Enter amount"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <label>Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option value={item} key={item}>
              {item}
            </option>
          ))}
        </select>

        <label>Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <button className="submit-button" type="submit">
          + Add {type === "expense" ? "Expense" : "Income"}
        </button>
      </form>
    </section>
  );
}

export default ExpenseForm;