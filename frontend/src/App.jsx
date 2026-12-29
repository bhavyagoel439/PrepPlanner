
import './App.css'
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Card from './components/Card'
import Footer from './components/Footer'

import Dashboard from './pages/Dashboard'
import About from './pages/About'
import Login from './pages/Login'

function Home() {
  return (
    <>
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
    </>
  )
}

function App() {
  return (
    <div className="app min-h-screen flex flex-col">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App
