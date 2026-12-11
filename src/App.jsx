import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import Summary from "./components/Summary";
import ExpenseForm from "./components/ExpenseForm";
import TransactionList from "./components/TransactionList";
import Charts from "./components/Charts";
import "./App.css";

const getCurrentMonth = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
};

const initialTransactions = [
  {
    id: "1",
    title: "Monthly Salary",
    amount: 25000,
    type: "income",
    category: "Salary",
    date: `${getCurrentMonth()}-01`
  },
  {
    id: "2",
    title: "Grocery Shopping",
    amount: 1800,
    type: "expense",
    category: "Food",
    date: `${getCurrentMonth()}-03`
  },
  {
    id: "3",
    title: "College Fees",
    amount: 3500,
    type: "expense",
    category: "Education",
    date: `${getCurrentMonth()}-05`
  },
  {
    id: "4",
    title: "Freelance Project",
    amount: 5000,
    type: "income",
    category: "Freelance",
    date: `${getCurrentMonth()}-08`
  },
  {
    id: "5",
    title: "Shopping",
    amount: 1200,
    type: "expense",
    category: "Shopping",
    date: `${getCurrentMonth()}-10`
  },
  {
    id: "6",
    title: "Bus and Auto",
    amount: 450,
    type: "expense",
    category: "Transport",
    date: `${getCurrentMonth()}-12`
  }
];

function App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const savedData = localStorage.getItem("finora-transactions");
      return savedData ? JSON.parse(savedData) : initialTransactions;
    } catch {
      return initialTransactions;
    }
  });

  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth());
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    localStorage.setItem(
      "finora-transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  const monthlyTransactions = useMemo(() => {
    return transactions.filter((item) =>
      item.date.startsWith(selectedMonth)
    );
  }, [transactions, selectedMonth]);

  const income = monthlyTransactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const expenses = monthlyTransactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  const balance = income - expenses;

  const filteredTransactions = monthlyTransactions
    .filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || item.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const handleAdd = (newTransaction) => {
    setTransactions((previous) => [newTransaction, ...previous]);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (confirmed) {
      setTransactions((previous) =>
        previous.filter((item) => item.id !== id)
      );
    }
  };

  const handleExport = () => {
    const headers = [
      "Transaction Name",
      "Type",
      "Category",
      "Amount",
      "Date"
    ];

    const rows = monthlyTransactions.map((item) => [
      item.title,
      item.type,
      item.category,
      item.amount,
      item.date
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `finora-transactions-${selectedMonth}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <Header />

      <main className="dashboard">
        <div className="dashboard-toolbar">
          <div>
            <p className="section-label">OVERVIEW</p>
            <h2>Your Financial Overview</h2>
          </div>

          <div className="toolbar-actions">
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              aria-label="Select month"
            />

            <button className="export-button" onClick={handleExport}>
              ↓ Export CSV
            </button>
          </div>
        </div>

        <Summary
          income={income}
          expenses={expenses}
          balance={balance}
        />

        <div className="main-grid">
          <ExpenseForm onAdd={handleAdd} />

          <TransactionList
            transactions={filteredTransactions}
            search={search}
            setSearch={setSearch}
            category={category}
            setCategory={setCategory}
            onDelete={handleDelete}
          />
        </div>

        <Charts transactions={monthlyTransactions} />
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <span>₹</span> Finora
        </div>
        <p>Take control of your money, one transaction at a time.</p>
        <p>© 2026 Finora Expense Tracker</p>
      </footer>
    </div>
  );
}

export default App;