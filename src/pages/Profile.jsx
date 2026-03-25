function Profile({ profileName, theme, setTheme, onLogout }) {
  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar">
          {profileName ? profileName.charAt(0).toUpperCase() : 'U'}
        </div>

        <h2>{profileName}</h2>
        <p>Atleta intermediário</p>
      </div>

      <div className="theme-box">
        <h3>Tema</h3>
        <div className="theme-actions">
          <button
            className={theme === 'light' ? 'theme-btn active-theme' : 'theme-btn'}
            onClick={() => setTheme('light')}
          >
            Claro
          </button>

          <button
            className={theme === 'dark' ? 'theme-btn active-theme' : 'theme-btn'}
            onClick={() => setTheme('dark')}
          >
            Escuro
          </button>
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat-card">
          <h3>12</h3>
          <span>Treinos</span>
        </div>

        <div className="stat-card">
          <h3>5h</h3>
          <span>Total</span>
        </div>

        <div className="stat-card">
          <h3>3</h3>
          <span>Sequência</span>
        </div>
      </div>

      <div className="profile-section">
        <h3>Conta</h3>
        <div className="profile-option">Editar perfil</div>
        <div className="profile-option">Notificações</div>
        <div className="profile-option">Privacidade</div>
      </div>

      <div className="profile-section">
        <h3>Preferências</h3>
        <div className="profile-option">Tema</div>
        <div className="profile-option">Idioma</div>
        <div className="profile-option">Ajuda</div>
      </div>

      <button className="logout-btn" onClick={onLogout}>
        Sair
      </button>
    </div>
  )
}

export default Profile