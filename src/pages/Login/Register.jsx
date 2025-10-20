import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Register.css'

function Register() {
  const navigate = useNavigate()
  const [showPassword1, setShowPassword1] = useState(false)
  const [showPassword2, setShowPassword2] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleRegister = () => {
    if (formData.password !== formData.confirmPassword) {
      alert('As senhas não coincidem!')
      return
    }
    console.log('Register:', formData)
    // Implementar lógica de registro
    navigate('/login')
  }

  return (
    <div className="register-container">
      <nav className="back-button" onClick={() => navigate(-1)}>
        <span>←</span>
      </nav>
      
      <header className="register-header">
        <section className="register-header-section">
          <h2 className="register-title">Registrar-se</h2>
          <p className="register-description">Por favor, registre-se para começar</p>
        </section>
      </header>
      
      <main className="register-main">
        <section className="register-content">
          <div className="register-field">
            <p className="field-label">NOME</p>
            <input 
              type="text"
              name="name"
              className="field-input"
              placeholder="André Vinícius"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          
          <div className="register-field">
            <p className="field-label">EMAIL</p>
            <input 
              type="email"
              name="email"
              className="field-input"
              placeholder="example@gmail.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          
          <div className="register-field">
            <p className="field-label">SENHA</p>
            <div className="password-field">
              <input 
                type={showPassword1 ? "text" : "password"}
                name="password"
                className="field-input"
                placeholder="* * * * * * * * * *"
                value={formData.password}
                onChange={handleChange}
              />
              <span 
                className="password-toggle"
                onClick={() => setShowPassword1(!showPassword1)}
              >
                👁️
              </span>
            </div>
          </div>
          
          <div className="register-field">
            <p className="field-label">REPETIR A SENHA</p>
            <div className="password-field">
              <input 
                type={showPassword2 ? "text" : "password"}
                name="confirmPassword"
                className="field-input"
                placeholder="* * * * * * * * * *"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              <span 
                className="password-toggle"
                onClick={() => setShowPassword2(!showPassword2)}
              >
                👁️
              </span>
            </div>
          </div>
        </section>
        
        <section className="register-button-section">
          <button type="button" className="register-button" onClick={handleRegister}>
            REGISTRAR-SE
          </button>
        </section>
      </main>
    </div>
  )
}

export default Register
