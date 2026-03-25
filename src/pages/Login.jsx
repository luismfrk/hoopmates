import { useState } from 'react'

function Login({ onLogin }) {
  const [name, setName] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!name.trim()) return

    onLogin(name)
  }

  return (
    <div className="login-page">
      <div className="login-box">
        <h1>HoopMate</h1>
        <p>Entre para continuar seus treinos</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Digite seu nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button type="submit">Entrar</button>
        </form>
      </div>
    </div>
  )
}

export default Login