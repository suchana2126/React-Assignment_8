function Summary({ income, expenses, balance }) {
  const cards = [
    {
      title: "Total Income",
      amount: income,
      icon: "↗",
      className: "income-card"
    },
    {
      title: "Total Expenses",
      amount: expenses,
      icon: "↘",
      className: "expense-card"
    },
    {
      title: "Available Balance",
      amount: balance,
      icon: "₹",
      className: "balance-card"
    }
  ];

  return (
    <section className="summary-grid">
      {cards.map((card) => (
        <div className={`summary-card ${card.className}`} key={card.title}>
          <div className="summary-top">
            <span>{card.title}</span>
            <div className="summary-icon">{card.icon}</div>
          </div>

          <h2>
            {card.amount.toLocaleString("en-IN", {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 2
            })}
          </h2>

          <p>For the selected month</p>
        </div>
      ))}
    </section>
  );
}

export default Summary;