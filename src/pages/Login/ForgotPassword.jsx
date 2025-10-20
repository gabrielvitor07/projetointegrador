import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './ForgotPassword.css'

function ForgotPassword() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')

  const handleSendCode = () => {
    console.log('Send code to:', email)
    // Implementar lógica de recuperação de senha
  }

  return (
    <div className="forgot-password-container">
      <nav className="back-button" onClick={() => navigate(-1)}>
        <span>←</span>
      </nav>
      
      <header className="forgot-password-header">
        <section className="forgot-password-header-section">
          <h2 className="forgot-password-title">Esqueci a senha</h2>
          <p className="forgot-password-description">Digite seu e-mail para recuperar o acesso.</p>
        </section>
      </header>
      
      <main className="forgot-password-main">
        <section className="forgot-password-content">
          <div className="email-box">
            <p className="email-label">EMAIL</p>
            <input 
              type="email"
              className="email-input"
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          
          <div className="send-button-section">
            <button type="button" className="send-button" onClick={handleSendCode}>
              ENVIAR CÓDIGO
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}

export default ForgotPassword
