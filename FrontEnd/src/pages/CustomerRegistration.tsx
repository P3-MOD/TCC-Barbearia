import React, { useState, useEffect } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Scissors, 
  Star, 
  Crown,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  UserCheck,
  Shield,
  ChevronLeft
} from 'lucide-react';
import './CustomerRegistration.css';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDate: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
  receivePromotions: boolean;
}

interface FormErrors {
  [key: string]: string;
}

export function CustomerRegistration() {
  const [isVisible, setIsVisible] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    birthDate: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
    receivePromotions: true
  });
  const [errors, setErrors] = useState<FormErrors>({});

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
      case 'firstName':
      case 'lastName':
        if (!value.trim()) return 'Este campo é obrigatório';
        if (value.length < 2) return 'Deve ter pelo menos 2 caracteres';
        return '';
      
      case 'email':
        if (!value.trim()) return 'Email é obrigatório';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Email inválido';
        return '';
      
      case 'phone':
        if (!value.trim()) return 'Telefone é obrigatório';
        const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
        if (!phoneRegex.test(value)) return 'Formato: (11) 99999-9999';
        return '';
      
      case 'birthDate':
        if (!value) return 'Data de nascimento é obrigatória';
        const birthYear = new Date(value).getFullYear();
        const currentYear = new Date().getFullYear();
        if (currentYear - birthYear < 16) return 'Deve ser maior de 16 anos';
        return '';
      
      case 'password':
        if (!value) return 'Senha é obrigatória';
        if (value.length < 6) return 'Deve ter pelo menos 6 caracteres';
        return '';
      
      case 'confirmPassword':
        if (!value) return 'Confirmação de senha é obrigatória';
        if (value !== formData.password) return 'Senhas não coincidem';
        return '';
      
      case 'zipCode':
        if (!value.trim()) return 'CEP é obrigatório';
        const zipRegex = /^\d{5}-\d{3}$/;
        if (!zipRegex.test(value)) return 'Formato: 12345-678';
        return '';
      
      default:
        return '';
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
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

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length <= 11) {
      if (value.length <= 2) {
        value = value;
      } else if (value.length <= 6) {
        value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
      } else if (value.length <= 10) {
        value = `(${value.slice(0, 2)}) ${value.slice(2, 6)}-${value.slice(6)}`;
      } else {
        value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7, 11)}`;
      }
    }

    setFormData(prev => ({ ...prev, phone: value }));
    
    const error = validateField('phone', value);
    setErrors(prev => ({ ...prev, phone: error }));
  };

  const handleZipCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length <= 8) {
      if (value.length <= 5) {
        value = value;
      } else {
        value = `${value.slice(0, 5)}-${value.slice(5)}`;
      }
    }

    setFormData(prev => ({ ...prev, zipCode: value }));
    
    const error = validateField('zipCode', value);
    setErrors(prev => ({ ...prev, zipCode: error }));
  };

  const validateStep = (step: number): boolean => {
    const stepFields = {
      1: ['firstName', 'lastName', 'email', 'phone'],
      2: ['birthDate', 'address', 'city', 'state', 'zipCode'],
      3: ['password', 'confirmPassword']
    };

    const fieldsToValidate = stepFields[step as keyof typeof stepFields];
    let hasErrors = false;
    const newErrors: FormErrors = {};

    fieldsToValidate.forEach(field => {
      const error = validateField(field, formData[field as keyof FormData] as string);
      if (error) {
        newErrors[field] = error;
        hasErrors = true;
      }
    });

    setErrors(prev => ({ ...prev, ...newErrors }));
    return !hasErrors;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.acceptTerms) {
      setErrors(prev => ({ ...prev, acceptTerms: 'Você deve aceitar os termos' }));
      return;
    }

    if (!validateStep(3)) return;

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Cadastro realizado com sucesso!');
      // Here you would typically redirect to login or dashboard
    }, 2000);
  };

  const renderStep1 = () => (
    <div className="form-step">
      <div className="step-header">
        <h3>Informações Pessoais</h3>
        <p>Vamos começar com seus dados básicos</p>
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="firstName">Nome *</label>
          <div className="input-wrapper">
            <User className="input-icon" />
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              placeholder="Digite seu nome"
              className={errors.firstName ? 'error' : ''}
            />
          </div>
          {errors.firstName && <span className="error-message">{errors.firstName}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="lastName">Sobrenome *</label>
          <div className="input-wrapper">
            <User className="input-icon" />
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              placeholder="Digite seu sobrenome"
              className={errors.lastName ? 'error' : ''}
            />
          </div>
          {errors.lastName && <span className="error-message">{errors.lastName}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <div className="input-wrapper">
            <Mail className="input-icon" />
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="seu@email.com"
              className={errors.email ? 'error' : ''}
            />
          </div>
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="phone">Telefone *</label>
          <div className="input-wrapper">
            <Phone className="input-icon" />
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handlePhoneChange}
              placeholder="(11) 99999-9999"
              className={errors.phone ? 'error' : ''}
            />
          </div>
          {errors.phone && <span className="error-message">{errors.phone}</span>}
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="form-step">
      <div className="step-header">
        <h3>Endereço e Data de Nascimento</h3>
        <p>Precisamos dessas informações para completar seu perfil</p>
      </div>
      
      <div className="form-group">
        <label htmlFor="birthDate">Data de Nascimento *</label>
        <div className="input-wrapper">
          <Calendar className="input-icon" />
          <input
            type="date"
            id="birthDate"
            name="birthDate"
            value={formData.birthDate}
            onChange={handleInputChange}
            className={errors.birthDate ? 'error' : ''}
          />
        </div>
        {errors.birthDate && <span className="error-message">{errors.birthDate}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="address">Endereço *</label>
        <div className="input-wrapper">
          <MapPin className="input-icon" />
          <input
            type="text"
            id="address"
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            placeholder="Rua, número, complemento"
            className={errors.address ? 'error' : ''}
          />
        </div>
        {errors.address && <span className="error-message">{errors.address}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="city">Cidade *</label>
          <div className="input-wrapper">
            <MapPin className="input-icon" />
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              placeholder="Sua cidade"
              className={errors.city ? 'error' : ''}
            />
          </div>
          {errors.city && <span className="error-message">{errors.city}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="state">Estado *</label>
          <div className="input-wrapper">
            <MapPin className="input-icon" />
            <input
              type="text"
              id="state"
              name="state"
              value={formData.state}
              onChange={handleInputChange}
              placeholder="MG"
              maxLength={2}
              className={errors.state ? 'error' : ''}
            />
          </div>
          {errors.state && <span className="error-message">{errors.state}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="zipCode">CEP *</label>
          <div className="input-wrapper">
            <MapPin className="input-icon" />
            <input
              type="text"
              id="zipCode"
              name="zipCode"
              value={formData.zipCode}
              onChange={handleZipCodeChange}
              placeholder="12345-678"
              className={errors.zipCode ? 'error' : ''}
            />
          </div>
          {errors.zipCode && <span className="error-message">{errors.zipCode}</span>}
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="form-step">
      <div className="step-header">
        <h3>Segurança da Conta</h3>
        <p>Crie uma senha segura para proteger sua conta</p>
      </div>
      
      <div className="form-group">
        <label htmlFor="password">Senha *</label>
        <div className="input-wrapper">
          <Shield className="input-icon" />
          <input
            type={showPassword ? 'text' : 'password'}
            id="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            placeholder="Mínimo 6 caracteres"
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
      
      <div className="form-group">
        <label htmlFor="confirmPassword">Confirmar Senha *</label>
        <div className="input-wrapper">
          <Shield className="input-icon" />
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            placeholder="Digite a senha novamente"
            className={errors.confirmPassword ? 'error' : ''}
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? <EyeOff /> : <Eye />}
          </button>
        </div>
        {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
      </div>

      <div className="form-group checkbox-group">
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="acceptTerms"
            checked={formData.acceptTerms}
            onChange={handleInputChange}
          />
          <span className="checkbox-custom"></span>
          Aceito os <a href="#" className="link">termos de uso</a> e <a href="#" className="link">política de privacidade</a> *
        </label>
        {errors.acceptTerms && <span className="error-message">{errors.acceptTerms}</span>}
      </div>

      <div className="form-group checkbox-group">
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="receivePromotions"
            checked={formData.receivePromotions}
            onChange={handleInputChange}
          />
          <span className="checkbox-custom"></span>
          Quero receber promoções e novidades por email
        </label>
      </div>
    </div>
  );

  return (
    <div className={`registration-container ${isVisible ? 'visible' : ''}`}>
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

      <header className="registration-header">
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

      <main className="registration-main">
        <div className="registration-content scroll-animate">
          <div className="registration-card">
            <div className="card-header">
              <div className="header-icon-wrapper">
                <UserCheck className="header-icon glow" />
              </div>
              <h2>Criar Conta</h2>
              <p>Junte-se a milhares de usuários que já usam o BarberApp</p>
            </div>

            <div className="progress-bar">
              <div className="progress-steps">
                {[1, 2, 3].map((step) => (
                  <div key={step} className={`progress-step ${currentStep >= step ? 'active' : ''} ${currentStep > step ? 'completed' : ''}`}>
                    <div className="step-circle">
                      {currentStep > step ? <Check /> : step}
                    </div>
                    <span className="step-label">
                      {step === 1 && 'Dados Pessoais'}
                      {step === 2 && 'Endereço'}
                      {step === 3 && 'Segurança'}
                    </span>
                  </div>
                ))}
              </div>
              <div className="progress-line">
                <div 
                  className="progress-fill" 
                  style={{ width: `${((currentStep - 1) / 2) * 100}%` }}
                ></div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="registration-form">
              {currentStep === 1 && renderStep1()}
              {currentStep === 2 && renderStep2()}
              {currentStep === 3 && renderStep3()}

              <div className="form-actions">
                {currentStep > 1 && (
                  <button type="button" className="secondary-btn" onClick={handlePrevStep}>
                    <ChevronLeft className="button-icon" />
                    Anterior
                  </button>
                )}
                
                {currentStep < 3 ? (
                  <button type="button" className="primary-btn" onClick={handleNextStep}>
                    Próximo
                    <ArrowRight className="button-icon slide" />
                  </button>
                ) : (
                  <button type="submit" className="primary-btn" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <div className="loading-spinner"></div>
                        Criando conta...
                      </>
                    ) : (
                      <>
                        <UserCheck className="button-icon" />
                        Criar Conta
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>

            <div className="login-link">
              <p>Já tem uma conta? <a href="/login" className="link">Fazer login</a></p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default CustomerRegistration;