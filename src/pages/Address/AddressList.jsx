import { useNavigate } from 'react-router-dom'
import './AddressList.css'

function AddressList() {
  const navigate = useNavigate()

  return (
    <div className="address-list-container">
      <div className="address-first-part">
        <header className="address-header">
          <nav className="header-back" onClick={() => navigate(-1)}>
            <span>←</span>
          </nav>
          <p className="header-text">Endereços</p>
        </header>
        
        <main className="address-main">
          <section className="address-icon-section">
            <div className="location-icon">📍</div>
          </section>
          
          <section className="address-text-section">
            <p className="address-title">Nenhum endereço adicionado</p>
            <div className="address-description-box">
              <p className="address-description">
                Você deseja cadastrar um novo endereço? Clique no botão abaixo
              </p>
            </div>
          </section>
        </main>
      </div>
      
      <section className="address-button-section">
        <button 
          type="button" 
          className="address-button"
          onClick={() => navigate('/addresses/new')}
        >
          ADICIONAR NOVO ENDEREÇO
        </button>
      </section>
    </div>
  )
}

export default AddressList
