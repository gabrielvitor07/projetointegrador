import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './AddNewAddress.css'

function AddNewAddress() {
  const navigate = useNavigate()
  const [selectedOption, setSelectedOption] = useState(null)
  const [formData, setFormData] = useState({
    address: '',
    street: '',
    zipCode: '',
    houseNumber: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSave = () => {
    console.log('Save address:', { ...formData, favorite: selectedOption })
    // Implementar lógica de salvar endereço
    navigate('/addresses')
  }

  return (
    <div className="add-address-container">
      <section className="add-address-first-part">
        <header className="add-address-header">
          <nav className="header-back" onClick={() => navigate(-1)}>
            <span>←</span>
          </nav>
          <p className="header-text">Endereços</p>
        </header>
        
        <main className="add-address-main">
          <section className="address-input-section">
            <p className="input-label">ENDEREÇO</p>
            <div className="input-wrapper">
              <input 
                type="text"
                name="address"
                className="address-input"
                placeholder="endereço-txt, 321"
                value={formData.address}
                onChange={handleChange}
              />
            </div>
          </section>
          
          <section className="street-zipcode-section">
            <section className="half-input-section">
              <p className="input-label">Rua</p>
              <input 
                type="text"
                name="street"
                className="half-input"
                placeholder="Rua A vinte e cinco"
                value={formData.street}
                onChange={handleChange}
              />
            </section>
            
            <section className="half-input-section">
              <p className="input-label">CEP</p>
              <input 
                type="text"
                name="zipCode"
                className="half-input"
                placeholder="57084-025"
                value={formData.zipCode}
                onChange={handleChange}
              />
            </section>
          </section>
          
          <section className="house-number-section">
            <p className="input-label">NÚMERO DA RESIDÊNCIA</p>
            <input 
              type="number"
              name="houseNumber"
              className="address-input"
              placeholder="264"
              value={formData.houseNumber}
              onChange={handleChange}
            />
          </section>
          
          <section className="favorite-section">
            <p className="input-label">SALVAR COMO FAVORITO</p>
            <div className="favorite-options">
              <div 
                className={`favorite-option ${selectedOption === 'casa' ? 'active' : ''}`}
                onClick={() => setSelectedOption('casa')}
              >
                <p>Casa</p>
              </div>
              <div 
                className={`favorite-option ${selectedOption === 'trabalho' ? 'active' : ''}`}
                onClick={() => setSelectedOption('trabalho')}
              >
                <p>Trabalho</p>
              </div>
            </div>
          </section>
        </main>
      </section>
      
      <section className="save-button-section">
        <button type="button" className="save-button" onClick={handleSave}>
          SALVAR ENDEREÇO
        </button>
      </section>
    </div>
  )
}

export default AddNewAddress
