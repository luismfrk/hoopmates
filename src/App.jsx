import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'
import Home from './pages/Home'
import Training from './pages/Training'
import Profile from './pages/Profile'
import TrainingDetail from './pages/TrainingDetail'
import Auth from './pages/Auth'
import BottomNav from './components/BottomNav'

function App() {
  const [session, setSession] = useState(null)
  const [activeTab, setActiveTab] = useState('home')
  const [selectedTraining, setSelectedTraining] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light'
  })

  useEffect(() => {
    async function getSession() {
      const {
        data: { session },
      } = await supabase.auth.getSession()

      setSession(session)
    }

    getSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    localStorage.setItem('theme', theme)
  }, [theme])

  function openTrainingDetail(training) {
    setSelectedTraining(training)
  }

  function goBack() {
    setSelectedTraining(null)
  }

  function openCategory(category) {
    setSelectedCategory(category)
    setActiveTab('training')
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    setSelectedTraining(null)
    setActiveTab('home')
  }

  if (!session) {
    return <Auth />
  }

  const profileName =
    session.user.user_metadata?.name ||
    session.user.email?.split('@')[0] ||
    'Usuário'

  function renderPage() {
    if (selectedTraining) {
      return (
        <TrainingDetail
          training={selectedTraining}
          goBack={goBack}
        />
      )
    }

    if (activeTab === 'home') {
      return (
        <Home
          openTrainingDetail={openTrainingDetail}
          openCategory={openCategory}
          profileName={profileName}
        />
      )
    }

    if (activeTab === 'training') {
      return (
        <Training
          openTrainingDetail={openTrainingDetail}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      )
    }

    return (
      <Profile
        profileName={profileName}
        theme={theme}
        setTheme={setTheme}
        onLogout={handleLogout}
      />
    )
  }

  return (
    <div className={`app-container ${theme === 'dark' ? 'dark-theme' : ''}`}>
      <div className="app-content">
        {renderPage()}
      </div>

      {!selectedTraining && (
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      )}
    </div>
  )
}

export default App