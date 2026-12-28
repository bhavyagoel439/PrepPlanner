import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Card from './components/Card'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />

      <section className="features">
        <h2>Everything you need to stay on track</h2>

        <div className="card-container">
          <Card
            title="Study Planner"
            description="Plan your study sessions and organize your daily learning goals."
          />

          <Card
            title="Task Manager"
            description="Keep track of assignments, deadlines, and important tasks."
          />

          <Card
            title="Smart Progress"
            description="Monitor your progress and stay motivated towards your goals."
          />
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default App