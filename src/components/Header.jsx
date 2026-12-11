function Header() {
  return (
    <header className="header">
      <div className="header-brand">
        <div className="brand-icon">₹</div>
        <span>Finora</span>
      </div>

      <div className="header-content">
        <p className="eyebrow">PERSONAL FINANCE DASHBOARD</p>
        <h1>Expense Tracker</h1>
        <p className="header-description">
          Manage your money, track your spending and stay in control.
        </p>
      </div>

      <div className="header-tag">MY FINANCES</div>
    </header>
  );
}

export default Header;