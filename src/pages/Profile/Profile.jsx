import { useNavigate } from 'react-router-dom'
import './Profile.css'

function Profile() {
  const navigate = useNavigate()

  const menuItems = [
    {
      title: 'Dados da conta',
      icon: '👤',
      link: '/profile/personal'
    },
    {
      title: 'Endereços',
      icon: '📍',
      link: '/addresses'
    }
  ]

  const settingsItems = [
    {
      title: 'Notificações',
      icon: '🔔',
      link: '#'
    },
    {
      title: 'Pagamentos',
      icon: '💳',
      link: '#'
    }
  ]

  const supportItems = [
    {
      title: 'Ajuda',
      icon: '❓',
      link: '#'
    },
    {
      title: 'Configurações',
      icon: '⚙️',
      link: '#'
    }
  ]

  const handleLogout = () => {
    console.log('Logout')
    navigate('/login')
  }

  return (
    <div className="profile-container">
      <header className="profile-header">
        <nav className="header-back" onClick={() => navigate(-1)}>
          <span>←</span>
        </nav>
        <p className="header-text">Perfil</p>
      </header>
      
      <section className="profile-show">
        <div className="profile-image"></div>
        <p className="profile-name">Kauã Emanuel</p>
      </section>
      
      <main className="profile-content">
        <section className="profile-options">
          <div className="info-group">
            {menuItems.map((item, index) => (
              <div 
                key={index} 
                className="menu-item" 
                onClick={() => navigate(item.link)}
              >
                <div className="item-left">
                  <div className="item-icon">{item.icon}</div>
                  <p className="item-text">{item.title}</p>
                </div>
                <span className="arrow-right">›</span>
              </div>
            ))}
          </div>
          
          <div className="info-group">
            {settingsItems.map((item, index) => (
              <div 
                key={index} 
                className="menu-item"
                onClick={() => item.link !== '#' && navigate(item.link)}
              >
                <div className="item-left">
                  <div className="item-icon">{item.icon}</div>
                  <p className="item-text">{item.title}</p>
                </div>
                <span className="arrow-right">›</span>
              </div>
            ))}
          </div>
          
          <div className="info-group">
            {supportItems.map((item, index) => (
              <div 
                key={index} 
                className="menu-item"
                onClick={() => item.link !== '#' && navigate(item.link)}
              >
                <div className="item-left">
                  <div className="item-icon">{item.icon}</div>
                  <p className="item-text">{item.title}</p>
                </div>
                <span className="arrow-right">›</span>
              </div>
            ))}
          </div>
        </section>
        
        <section className="logout-section">
          <div className="logout-item" onClick={handleLogout}>
            <div className="item-left">
              <div className="item-icon">🚪</div>
              <p className="item-text">Log Out</p>
            </div>
            <span className="arrow-right">›</span>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Profile
