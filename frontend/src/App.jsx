
import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <h2>PrepPlanner.</h2>
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/dashboard">Dashboard</a>
          <a href="/about">About</a>
          <a href="/login">Login</a>
        </div>
      </nav>

      <main className="hero">
        <p className="tagline">PLAN SMARTER. STUDY BETTER.</p>
        <h1>Your goals, your pace,<br />your success.</h1>
        <p className="description">
          Organize your studies, manage your tasks,
          and make every study session count.
        </p>
        <button>Get Started</button>
      </main>
    </div>
  )
}

export default App
