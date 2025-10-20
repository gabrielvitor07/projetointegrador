import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Login.css'

function Login() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)

  const handleLogin = () => {
    console.log('Login:', { email, password, rememberMe })
    // Implementar lógica de login
    navigate('/profile')
  }

  return (
    <div className="login-container">
      <header className="login-header">
        <section className="login-header-section">
          <h2 className="login-title">Logar-se</h2>
          <p className="login-description">Por favor, faça login na sua conta existente.</p>
        </section>
      </header>
      
      <main className="login-main">
        <section>
          <section className="login-fields">
            <div className="login-field">
              <p className="field-label">EMAIL</p>
              <input 
                type="email" 
                placeholder="example@gmail.com" 
                className="field-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            
            <div className="login-field">
              <p className="field-label">SENHA</p>
              <div className="password-field">
                <input 
                  type={showPassword ? "text" : "password"}
                  placeholder="Digite sua senha" 
                  className="field-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <span 
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  👁️
                </span>
              </div>
              
              <div className="password-options">
                <div className="remember-me">
                  <input 
                    type="checkbox" 
                    id="remember-checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <label htmlFor="remember-checkbox">Lembrar-me</label>
                </div>
                <Link to="/forgot-password" className="forgot-password-link">
                  Esqueceu sua senha
                </Link>
              </div>
            </div>
          </section>
          
          <section className="login-button-section">
            <button type="button" className="login-button" onClick={handleLogin}>
              Logar-se
            </button>
          </section>
          
          <section className="register-section">
            <div className="register-text">
              <p>Não tem uma conta?</p>
              <Link to="/register" className="register-link">REGISTRE-SE</Link>
            </div>
          </section>
          
          <section className="social-login-section">
            <p>Ou</p>
            <div className="social-options">
              <div className="social-button facebook">
                <span>f</span>
              </div>
              <div className="social-button google">
                <span>G</span>
              </div>
              <div className="social-button apple">
                <span></span>
              </div>
            </div>
          </section>
        </section>
      </main>
    </div>
  )
}

export default Login
