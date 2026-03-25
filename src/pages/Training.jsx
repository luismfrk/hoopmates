import { useEffect, useMemo, useState } from 'react'
import trainings from '../data/trainings'

function Training({ openTrainingDetail, selectedCategory, setSelectedCategory }) {
  const [activeCategory, setActiveCategory] = useState(selectedCategory || 'Todos')
  const [search, setSearch] = useState('')

  const categories = ['Todos', 'Drible', 'Arremesso', 'Força', 'Cardio']

  useEffect(() => {
    setActiveCategory(selectedCategory || 'Todos')
  }, [selectedCategory])

  const filteredTrainings = useMemo(() => {
    return trainings.filter((training) => {
      const matchesCategory =
        activeCategory === 'Todos' || training.category === activeCategory

      const matchesSearch = training.title
        .toLowerCase()
        .includes(search.toLowerCase())

      return matchesCategory && matchesSearch
    })
  }, [activeCategory, search])

  function handleCategoryClick(category) {
    setActiveCategory(category)
    setSelectedCategory(category)
  }

  return (
    <div className="training-page">
      <div className="page-header">
        <p className="page-subtitle">Seus exercícios</p>
        <h2>Treinos</h2>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Buscar treino..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="filter-row">
        {categories.map((category) => (
          <button
            key={category}
            className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
            onClick={() => handleCategoryClick(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="training-page-list">
        {filteredTrainings.map((training) => (
          <div
            key={training.id}
            className="training-item"
            onClick={() => openTrainingDetail(training)}
          >
            <div className="training-info">
              <div className="training-icon">{training.icon}</div>

              <div>
                <h3>{training.title}</h3>
                <p>{training.description}</p>
              </div>
            </div>

            <span>{training.time}</span>
          </div>
        ))}

        {filteredTrainings.length === 0 && (
          <p className="empty-message">Nenhum treino encontrado.</p>
        )}
      </div>
    </div>
  )
}

export default Training