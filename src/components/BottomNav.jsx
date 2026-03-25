import { FaHome, FaDumbbell, FaUser } from 'react-icons/fa'

function BottomNav({ activeTab, setActiveTab }) {
  return (
    <div className="bottom-nav">
      <button
        className={activeTab === 'home' ? 'active' : ''}
        onClick={() => setActiveTab('home')}
      >
        <FaHome />
      </button>

      <button
        className={activeTab === 'training' ? 'active' : ''}
        onClick={() => setActiveTab('training')}
      >
        <FaDumbbell />
      </button>

      <button
        className={activeTab === 'profile' ? 'active' : ''}
        onClick={() => setActiveTab('profile')}
      >
        <FaUser />
      </button>
    </div>
  )
}

export default BottomNav