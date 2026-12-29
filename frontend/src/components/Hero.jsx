
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <main className="hero">
      <p className="tagline">PLAN SMARTER. STUDY BETTER.</p>

      <h1>
        Your goals, your pace,
        <br />
        your success.
      </h1>

      <p className="description">
        Organize your studies, manage your tasks,
        and make every study session count.
      </p>

      <Link to="/dashboard" className="hero-button">
        Get Started
      </Link>
    </main>
  )
}

export default Hero
