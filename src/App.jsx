import { useState } from 'react'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!email.trim() || !password.trim()) {
      setError('Veuillez renseigner votre email et votre mot de passe.')
      return
    }

    setError('')
    setIsLoggedIn(true)
  }

  if (isLoggedIn) {
    return (
      <main className="app">
        <section className="panel dashboard">
          <p className="status">Connexion reussie</p>
          <h1>Bienvenue dans votre app</h1>
          <p className="intro">
            Vous etes connecte avec le compte <strong>{email}</strong>.
          </p>
          <button type="button" onClick={() => setIsLoggedIn(false)}>
            Se deconnecter
          </button>
        </section>
      </main>
    )
  }

  return (
    <main className="app">
      <section className="panel login-panel">
        <p className="status">App React en ligne</p>
        <h1>Connexion</h1>
        <p className="intro">
          Entrez votre email et votre mot de passe pour acceder a l'application.
        </p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="exemple@email.com"
            autoComplete="email"
          />

          <label htmlFor="password">Mot de passe</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Votre mot de passe"
            autoComplete="current-password"
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">Se connecter</button>
        </form>
      </section>
    </main>
  )
}

export default App
