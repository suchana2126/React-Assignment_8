function TransactionList({
  transactions,
  search,
  setSearch,
  category,
  setCategory,
  onDelete
}) {
  const categories = [
    "All",
    ...new Set(transactions.map((item) => item.category))
  ];

  const formatAmount = (amount) =>
    amount.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2
    });

  return (
    <section className="panel transactions-panel">
      <div className="panel-heading">
        <div>
          <p className="section-label">YOUR ACTIVITY</p>
          <h2>Recent Transactions</h2>
        </div>

        <span className="transaction-count">
          {transactions.length} Records
        </span>
      </div>

      <div className="filters">
        <input
          type="search"
          placeholder="Search transactions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>

          {categories
            .filter((item) => item !== "All")
            .map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
        </select>
      </div>

      <div className="transaction-list">
        {transactions.length === 0 ? (
          <div className="empty-state">
            <span>◎</span>
            <h3>No transactions found</h3>
            <p>Try changing your search or add a new transaction.</p>
          </div>
        ) : (
          transactions.map((item) => (
            <div className="transaction-item" key={item.id}>
              <div className={`transaction-symbol ${item.type}`}>
                {item.type === "income" ? "↗" : "↘"}
              </div>

              <div className="transaction-details">
                <h3>{item.title}</h3>
                <p>
                  {item.category} <span>•</span> {item.date}
                </p>
              </div>

              <div className="transaction-amount">
                <strong className={item.type}>
                  {item.type === "income" ? "+" : "-"}
                  {formatAmount(item.amount)}
                </strong>
                <span>{item.type}</span>
              </div>

              <button
                className="delete-button"
                onClick={() => onDelete(item.id)}
                title="Delete transaction"
                aria-label={`Delete ${item.title}`}
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default TransactionList;