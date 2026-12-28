function Dashboard() {
  return (
    <div className="page">
      <h1>Welcome to Your Dashboard!</h1>

      <p>Stay organized and keep your learning goals on track.</p>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Today's Tasks</h3>
          <p>Manage your daily study activities.</p>
        </div>

        <div className="card">
          <h3>Study Hours</h3>
          <p>Keep track of your learning time.</p>
        </div>

        <div className="card">
          <h3>Progress</h3>
          <p>See how far you have come.</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard