import trainings from '../data/trainings'

function Home({ openTrainingDetail, openCategory, profileName }) {
  const featuredTraining = trainings.find((training) => training.featured)
  const popularTrainings = trainings.slice(0, 3)

  return (
    <div className="home-page">
      <div className="top-bar">
        <div>
          <p className="greeting">Olá, atleta</p>
          <h2>HoopMate</h2>
        </div>

        <div className="avatar">
          {profileName ? profileName.charAt(0).toUpperCase() : 'U'}
        </div>
      </div>

      <div className="search-box">
        <input type="text" placeholder="Buscar treino..." />
      </div>

      <div
        className="highlight-card"
        onClick={() => openTrainingDetail(featuredTraining)}
      >
        <div>
          <p className="highlight-label">Treino em destaque</p>
          <h3>{featuredTraining.title}</h3>
          <span>{featuredTraining.time}</span>
        </div>
        <button>Começar</button>
      </div>

      <div className="section">
        <div className="section-title">
          <h3>Treinos populares</h3>
          <span>Ver tudo</span>
        </div>

        <div className="training-list">
          {popularTrainings.map((training) => (
            <div
              key={training.id}
              className="training-card"
              onClick={() => openTrainingDetail(training)}
            >
              <div className="training-info">
                <div className="training-icon">{training.icon}</div>

                <div>
                  <h4>{training.title}</h4>
                  <p>{training.description}</p>
                </div>
              </div>

              <span className="training-time">{training.time}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="section-title">
          <h3>Categorias</h3>
        </div>

        <div className="category-list">
          <div className="category-card" onClick={() => openCategory('Drible')}>
            Drible
          </div>
          <div className="category-card" onClick={() => openCategory('Arremesso')}>
            Arremesso
          </div>
          <div className="category-card" onClick={() => openCategory('Força')}>
            Força
          </div>
          <div className="category-card" onClick={() => openCategory('Cardio')}>
            Cardio
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home