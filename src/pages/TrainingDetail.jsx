import { useEffect, useState } from 'react'

function TrainingDetail({ training, goBack }) {
  const [timeLeft, setTimeLeft] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning || timeLeft <= 0) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [isRunning, timeLeft])

  function convertMinutesToSeconds(timeString) {
    const minutes = parseInt(timeString)
    return minutes * 60
  }

  function handleStartTraining() {
    if (timeLeft === 0) {
      setTimeLeft(convertMinutesToSeconds(training.time))
    }
    setIsRunning(true)
  }

  function handlePauseTraining() {
    setIsRunning(false)
  }

  function handleResetTraining() {
    setIsRunning(false)
    setTimeLeft(0)
  }

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60

    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  return (
    <div className="training-detail-page">
      <button className="back-btn" onClick={goBack}>
        ← Voltar
      </button>

      <div className="detail-banner">
        <div className="detail-icon">{training.icon}</div>
        <p className="detail-label">Treino selecionado</p>
        <h2>{training.title}</h2>
        <span>{training.time}</span>
      </div>

      <div className="detail-stats">
        <div className="detail-stat-card">
          <strong>Nível</strong>
          <span>{training.level}</span>
        </div>

        <div className="detail-stat-card">
          <strong>Calorias</strong>
          <span>{training.calories}</span>
        </div>
      </div>

      <div className="detail-content">
        <h3>Descrição</h3>
        <p>{training.description}</p>

        <h3>Objetivo</h3>
        <p>
          Este treino foi pensado para melhorar seu desempenho, ajudando no
          desenvolvimento técnico e físico durante a prática.
        </p>

        <h3>Passo a passo</h3>

        <div className="steps-list">
          {training.steps.map((step, index) => (
            <div key={index} className="step-item">
              <div className="step-number">{index + 1}</div>
              <p>{step}</p>
            </div>
          ))}
        </div>

        <div className="timer-box">
          <h3>Cronômetro</h3>
          <div className="timer-display">
            {timeLeft > 0 ? formatTime(timeLeft) : training.time}
          </div>

          <div className="timer-actions">
            <button className="start-training-btn" onClick={handleStartTraining}>
              Iniciar treino
            </button>

            <button className="pause-btn" onClick={handlePauseTraining}>
              Pausar
            </button>

            <button className="reset-btn" onClick={handleResetTraining}>
              Resetar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrainingDetail