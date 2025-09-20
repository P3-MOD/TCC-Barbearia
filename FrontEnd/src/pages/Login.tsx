import React, { useState, useEffect } from 'react';
import { 
  User, 
  Mail, 
  Eye, 
  EyeOff, 
  Scissors, 
  Star, 
  Crown,
  ArrowRight,
  Shield,
  ChevronLeft,
  Building2,
  UserCheck
} from 'lucide-react';
import './Login.css';

interface LoginData {
  email: string;
  password: string;
  userType: 'client' | 'business';
  rememberMe: boolean;
}

interface LoginErrors {
  [key: string]: string;
}

export function Login() {
  const [isVisible, setIsVisible] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginData, setLoginData] = useState<LoginData>({
    email: '',
    password: '',
    userType: 'client',
    rememberMe: false
  });
  const [errors, setErrors] = useState<LoginErrors>({});

  useEffect(() => {
    setIsVisible(true);

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.scroll-animate, .scroll-animate-left, .scroll-animate-right, .scroll-animate-scale');
    animateElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const validateField = (name: string, value: string): string => {
    switch (name) {
      case 'email':
        if (!value.trim()) return 'Email é obrigatório';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Email inválido';
        return '';
      
      case 'password':
        if (!value) return 'Senha é obrigatória';
        if (value.length < 6) return 'Senha deve ter pelo menos 6 caracteres';
        return '';
      
      default:
        return '';
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    
    setLoginData(prev => ({
      ...prev,
      [name]: newValue
    }));

    // Validate field on change
    if (type !== 'checkbox') {
      const error = validateField(name, value);
      setErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
  };

  const handleUserTypeChange = (type: 'client' | 'business') => {
    setLoginData(prev => ({
      ...prev,
      userType: type
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: LoginErrors = {};
    let hasErrors = false;

    const emailError = validateField('email', loginData.email);
    const passwordError = validateField('password', loginData.password);

    if (emailError) {
      newErrors.email = emailError;
      hasErrors = true;
    }

    if (passwordError) {
      newErrors.password = passwordError;
      hasErrors = true;
    }

    setErrors(newErrors);
    return !hasErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      alert(`Login realizado com sucesso como ${loginData.userType === 'client' ? 'Cliente' : 'Empresa'}!`);
      // Here you would typically redirect to dashboard
    }, 2000);
  };

  const handleForgotPassword = () => {
    alert('Funcionalidade de recuperação de senha será implementada em breve!');
  };

  return (
    <div className={`login-container ${isVisible ? 'visible' : ''}`}>
      <div className="floating-elements">
        <div className="floating-scissors">
          <Scissors className="floating-icon" />
        </div>
        <div className="floating-star">
          <Star className="floating-icon" />
        </div>
        <div className="floating-crown">
          <Crown className="floating-icon" />
        </div>
      </div>

      <header className="login-header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon-wrapper">
              <Scissors className="logo-icon rotating" />
            </div>
            <h1>BarberApp</h1>
          </div>
          <button className="back-button" onClick={() => window.history.back()}>
            <ChevronLeft className="back-icon" />
            Voltar
          </button>
        </div>
      </header>

      <main className="login-main">
        <div className="login-content scroll-animate">
          <div className="login-card">
            <div className="card-header">
              <div className="header-icon-wrapper">
                <Shield className="header-icon glow" />
              </div>
              <h2>Entrar na Conta</h2>
              <p>Acesse sua conta no BarberApp</p>
            </div>

            <div className="user-type-selector">
              <button
                type="button"
                className={`user-type-btn ${loginData.userType === 'client' ? 'active' : ''}`}
                onClick={() => handleUserTypeChange('client')}
              >
                <UserCheck className="user-type-icon" />
                <div className="user-type-text">
                  <span className="user-type-title">Cliente</span>
                  <span className="user-type-desc">Agendar serviços</span>
                </div>
              </button>
              
              <button
                type="button"
                className={`user-type-btn ${loginData.userType === 'business' ? 'active' : ''}`}
                onClick={() => handleUserTypeChange('business')}
              >
                <Building2 className="user-type-icon" />
                <div className="user-type-text">
                  <span className="user-type-title">Empresa</span>
                  <span className="user-type-desc">Gerenciar negócio</span>
                </div>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <div className="input-wrapper">
                  <Mail className="input-icon" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={loginData.email}
                    onChange={handleInputChange}
                    placeholder="seu@email.com"
                    className={errors.email ? 'error' : ''}
                  />
                </div>
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="password">Senha</label>
                <div className="input-wrapper">
                  <Shield className="input-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={loginData.password}
                    onChange={handleInputChange}
                    placeholder="Sua senha"
                    className={errors.password ? 'error' : ''}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff /> : <Eye />}
                  </button>
                </div>
                {errors.password && <span className="error-message">{errors.password}</span>}
              </div>

              <div className="form-options">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={loginData.rememberMe}
                    onChange={handleInputChange}
                  />
                  <span className="checkbox-custom"></span>
                  Lembrar de mim
                </label>
                
                <button
                  type="button"
                  className="forgot-password"
                  onClick={handleForgotPassword}
                >
                  Esqueci minha senha
                </button>
              </div>

              <button type="submit" className="primary-btn login-btn" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <div className="loading-spinner"></div>
                    Entrando...
                  </>
                ) : (
                  <>
                    <Shield className="button-icon" />
                    Entrar
                    <ArrowRight className="button-icon slide" />
                  </>
                )}
              </button>
            </form>

            <div className="divider">
              <span>ou</span>
            </div>

            <div className="register-links">
              <div className="register-option">
                <h4>Novo Cliente?</h4>
                <p>Crie sua conta para agendar serviços</p>
                <a href="/RegisterUser" className="register-link client">
                  <UserCheck className="link-icon" />
                  Cadastrar como Cliente
                </a>
              </div>
              
              <div className="register-option">
                <h4>Nova Empresa?</h4>
                <p>Cadastre sua empresa e aumente a clientela</p>
                <a href="/RegisterEmp" className="register-link business">
                  <Building2 className="link-icon" />
                  Cadastrar Empresa
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Login;