function Dashboard() {
  return (
    <div className="container">
      <h1>Your Dashboard</h1>

      <div className="dashboard-grid">
        <div className="stat-card">
          <h2>12</h2>
          <p>Problems Solved</p>
        </div>

        <div className="stat-card">
          <h2>7</h2>
          <p>Day Streak 🔥</p>
        </div>

        <div className="stat-card">
          <h2>Easy: 6 | Medium: 4 | Hard: 2</h2>
          <p>Difficulty Breakdown</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;