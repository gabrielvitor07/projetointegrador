import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import './EditAddress.css'

function EditAddress() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [selectedOption, setSelectedOption] = useState('casa')
  const [formData, setFormData] = useState({
    number: '',
    complement: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSave = () => {
    console.log('Update address:', { id, ...formData, favorite: selectedOption })
    // Implementar lógica de atualizar endereço
    navigate('/addresses')
  }

  return (
    <div className="edit-address-container">
      <section className="edit-address-first-part">
        <header className="edit-address-header">
          <nav className="header-back" onClick={() => navigate(-1)}>
            <span>←</span>
          </nav>
          <p className="header-text">Editar endereços</p>
        </header>
        
        <main className="edit-address-main">
          <section className="address-description">
            <p className="address-main-text">Av. Antônio Lisboa de Amorim</p>
            <p className="address-secondary-text">Benedito Bentes, Maceió, AL</p>
          </section>
          
          <section className="edit-inputs-section">
            <input 
              type="number"
              name="number"
              className="edit-input"
              placeholder="Número *"
              value={formData.number}
              onChange={handleChange}
            />
            <input 
              type="text"
              name="complement"
              className="edit-input"
              placeholder="Complemento"
              value={formData.complement}
              onChange={handleChange}
            />
          </section>
          
          <section className="favorite-edit-section">
            <p className="favorite-title">Favoritar endereço</p>
            <div className="favorite-options-edit">
              <div 
                className={`favorite-option-edit ${selectedOption === 'casa' ? 'active' : ''}`}
                onClick={() => setSelectedOption('casa')}
              >
                <svg width="15" height="17" viewBox="0 0 15 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 6.05556L7.5 1L14 6.05556V14C14 14.3831 13.8478 14.7505 13.5769 15.0214C13.306 15.2923 12.9386 15.4444 12.5556 15.4444H2.44444C2.06135 15.4444 1.69395 15.2923 1.42307 15.0214C1.15218 14.7505 1 14.3831 1 14V6.05556Z" stroke="currentColor" strokeWidth="1.44444" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M5.33333 15.4444V8.22217H9.66666V15.4444" stroke="currentColor" strokeWidth="1.44444" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <p className="favorite-text">Casa</p>
              </div>
              
              <div 
                className={`favorite-option-edit ${selectedOption === 'trabalho' ? 'active' : ''}`}
                onClick={() => setSelectedOption('trabalho')}
              >
                <svg width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.7 3.59998H2.3C1.58203 3.59998 1 4.18201 1 4.89998V11.4C1 12.1179 1.58203 12.7 2.3 12.7H12.7C13.418 12.7 14 12.1179 14 11.4V4.89998C14 4.18201 13.418 3.59998 12.7 3.59998Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M10.1 12.7V2.3C10.1 1.95522 9.96303 1.62456 9.71923 1.38076C9.47544 1.13696 9.14478 1 8.79999 1H6.19999C5.85521 1 5.52455 1.13696 5.28076 1.38076C5.03696 1.62456 4.89999 1.95522 4.89999 2.3V12.7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <p className="favorite-text">Trabalho</p>
              </div>
            </div>
          </section>
        </main>
      </section>
      
      <section className="save-button-section-edit">
        <button type="button" className="save-button-edit" onClick={handleSave}>
          SALVAR ENDEREÇO
        </button>
      </section>
    </div>
  )
}

export default EditAddress
