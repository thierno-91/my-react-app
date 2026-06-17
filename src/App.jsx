import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="app">
      <section className="hero-panel">
        <p className="status">Deploiement Vercel reussi</p>
        <h1>Bienvenue sur mon app React</h1>
        <p className="intro">
          Cette application est maintenant en ligne et accessible directement
          depuis Vercel.
        </p>
        <button type="button" onClick={() => setCount((value) => value + 1)}>
          Tester le bouton: {count}
        </button>
      </section>
    </main>
  )
}

export default App
