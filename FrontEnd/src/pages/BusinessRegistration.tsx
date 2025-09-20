import React, { useState, useEffect } from 'react';
import { 
  Building2, 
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
  Shield,
  ChevronLeft,
  Clock,
  Users,
  Camera,
  FileText,
  CreditCard
} from 'lucide-react';
import './BusinessRegistration.css';

interface FormData {
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  cnpj: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  businessType: string;
  foundedYear: string;
  employeeCount: string;
  description: string;
  services: string[];
  workingHours: {
    monday: { open: string; close: string; closed: boolean };
    tuesday: { open: string; close: string; closed: boolean };
    wednesday: { open: string; close: string; closed: boolean };
    thursday: { open: string; close: string; closed: boolean };
    friday: { open: string; close: string; closed: boolean };
    saturday: { open: string; close: string; closed: boolean };
    sunday: { open: string; close: string; closed: boolean };
  };
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
  receivePromotions: boolean;
}

interface FormErrors {
  [key: string]: string;
}

export function BusinessRegistration() {
  const [isVisible, setIsVisible] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    businessName: '',
    ownerName: '',
    email: '',
    phone: '',
    cnpj: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    businessType: 'barbearia',
    foundedYear: '',
    employeeCount: '',
    description: '',
    services: [],
    workingHours: {
      monday: { open: '08:00', close: '18:00', closed: false },
      tuesday: { open: '08:00', close: '18:00', closed: false },
      wednesday: { open: '08:00', close: '18:00', closed: false },
      thursday: { open: '08:00', close: '18:00', closed: false },
      friday: { open: '08:00', close: '18:00', closed: false },
      saturday: { open: '08:00', close: '16:00', closed: false },
      sunday: { open: '08:00', close: '14:00', closed: true }
    },
    password: '',
    confirmPassword: '',
    acceptTerms: false,
    receivePromotions: true
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const availableServices = [
    'Corte Masculino',
    'Corte Feminino',
    'Barba',
    'Bigode',
    'Sobrancelha',
    'Lavagem',
    'Hidratação',
    'Coloração',
    'Luzes',
    'Relaxamento',
    'Escova',
    'Penteado'
  ];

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
      case 'businessName':
      case 'ownerName':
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
      
      case 'cnpj':
        if (!value.trim()) return 'CNPJ é obrigatório';
        const cnpjRegex = /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/;
        if (!cnpjRegex.test(value)) return 'Formato: 12.345.678/0001-90';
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const target = e.target as HTMLInputElement;
    const newValue = type === 'checkbox' ? target.checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));

    if (type !== 'checkbox') {
      const error = validateField(name, value);
      setErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
  };

  const handleServiceToggle = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const handleWorkingHoursChange = (day: string, field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      workingHours: {
        ...prev.workingHours,
        [day]: {
          ...prev.workingHours[day as keyof typeof prev.workingHours],
          [field]: value
        }
      }
    }));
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

  const handleCNPJChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length <= 14) {
      if (value.length <= 2) {
        value = value;
      } else if (value.length <= 5) {
        value = `${value.slice(0, 2)}.${value.slice(2)}`;
      } else if (value.length <= 8) {
        value = `${value.slice(0, 2)}.${value.slice(2, 5)}.${value.slice(5)}`;
      } else if (value.length <= 12) {
        value = `${value.slice(0, 2)}.${value.slice(2, 5)}.${value.slice(5, 8)}/${value.slice(8)}`;
      } else {
        value = `${value.slice(0, 2)}.${value.slice(2, 5)}.${value.slice(5, 8)}/${value.slice(8, 12)}-${value.slice(12)}`;
      }
    }

    setFormData(prev => ({ ...prev, cnpj: value }));
    
    const error = validateField('cnpj', value);
    setErrors(prev => ({ ...prev, cnpj: error }));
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
      1: ['businessName', 'ownerName', 'email', 'phone', 'cnpj'],
      2: ['address', 'city', 'state', 'zipCode', 'businessType'],
      3: ['description'],
      4: ['password', 'confirmPassword']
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

    if (!validateStep(4)) return;

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Cadastro de empresa realizado com sucesso!');
      // Here you would typically redirect to dashboard
    }, 2000);
  };

  const renderStep1 = () => (
    <div className="form-step">
      <div className="step-header">
        <h3>Informações da Empresa</h3>
        <p>Dados básicos da sua empresa</p>
      </div>
      
      <div className="form-group">
        <label htmlFor="businessName">Nome da Empresa *</label>
        <div className="input-wrapper">
          <Building2 className="input-icon" />
          <input
            type="text"
            id="businessName"
            name="businessName"
            value={formData.businessName}
            onChange={handleInputChange}
            placeholder="Nome da sua barbearia"
            className={errors.businessName ? 'error' : ''}
          />
        </div>
        {errors.businessName && <span className="error-message">{errors.businessName}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="ownerName">Nome do Proprietário *</label>
        <div className="input-wrapper">
          <Users className="input-icon" />
          <input
            type="text"
            id="ownerName"
            name="ownerName"
            value={formData.ownerName}
            onChange={handleInputChange}
            placeholder="Seu nome completo"
            className={errors.ownerName ? 'error' : ''}
          />
        </div>
        {errors.ownerName && <span className="error-message">{errors.ownerName}</span>}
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
              placeholder="empresa@email.com"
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

      <div className="form-group">
        <label htmlFor="cnpj">CNPJ *</label>
        <div className="input-wrapper">
          <FileText className="input-icon" />
          <input
            type="text"
            id="cnpj"
            name="cnpj"
            value={formData.cnpj}
            onChange={handleCNPJChange}
            placeholder="12.345.678/0001-90"
            className={errors.cnpj ? 'error' : ''}
          />
        </div>
        {errors.cnpj && <span className="error-message">{errors.cnpj}</span>}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="form-step">
      <div className="step-header">
        <h3>Localização e Detalhes</h3>
        <p>Onde sua empresa está localizada</p>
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

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="businessType">Tipo de Negócio *</label>
          <div className="input-wrapper">
            <Building2 className="input-icon" />
            <select
              id="businessType"
              name="businessType"
              value={formData.businessType}
              onChange={handleInputChange}
              className={errors.businessType ? 'error' : ''}
            >
              <option value="barbearia">Barbearia</option>
              <option value="salao">Salão de Beleza</option>
              <option value="estetica">Clínica de Estética</option>
              <option value="spa">Spa</option>
            </select>
          </div>
          {errors.businessType && <span className="error-message">{errors.businessType}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="foundedYear">Ano de Fundação</label>
          <div className="input-wrapper">
            <Calendar className="input-icon" />
            <input
              type="number"
              id="foundedYear"
              name="foundedYear"
              value={formData.foundedYear}
              onChange={handleInputChange}
              placeholder="2020"
              min="1900"
              max={new Date().getFullYear()}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="employeeCount">Número de Funcionários</label>
          <div className="input-wrapper">
            <Users className="input-icon" />
            <select
              id="employeeCount"
              name="employeeCount"
              value={formData.employeeCount}
              onChange={handleInputChange}
            >
              <option value="">Selecione</option>
              <option value="1">1 funcionário</option>
              <option value="2-5">2-5 funcionários</option>
              <option value="6-10">6-10 funcionários</option>
              <option value="11+">Mais de 10</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="form-step">
      <div className="step-header">
        <h3>Serviços e Horários</h3>
        <p>Configure os serviços oferecidos e horário de funcionamento</p>
      </div>
      
      <div className="form-group">
        <label htmlFor="description">Descrição da Empresa</label>
        <div className="input-wrapper">
          <FileText className="input-icon" />
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Descreva sua empresa, especialidades e diferenciais..."
            rows={4}
            className={errors.description ? 'error' : ''}
          />
        </div>
        {errors.description && <span className="error-message">{errors.description}</span>}
      </div>

      <div className="form-group">
        <label>Serviços Oferecidos</label>
        <div className="services-grid">
          {availableServices.map((service) => (
            <label key={service} className="service-checkbox">
              <input
                type="checkbox"
                checked={formData.services.includes(service)}
                onChange={() => handleServiceToggle(service)}
              />
              <span className="checkbox-custom"></span>
              {service}
            </label>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label>Horário de Funcionamento</label>
        <div className="working-hours">
          {Object.entries(formData.workingHours).map(([day, hours]) => (
            <div key={day} className="day-schedule">
              <div className="day-name">
                {day === 'monday' && 'Segunda'}
                {day === 'tuesday' && 'Terça'}
                {day === 'wednesday' && 'Quarta'}
                {day === 'thursday' && 'Quinta'}
                {day === 'friday' && 'Sexta'}
                {day === 'saturday' && 'Sábado'}
                {day === 'sunday' && 'Domingo'}
              </div>
              <div className="day-controls">
                <label className="closed-checkbox">
                  <input
                    type="checkbox"
                    checked={hours.closed}
                    onChange={(e) => handleWorkingHoursChange(day, 'closed', e.target.checked)}
                  />
                  <span className="checkbox-custom"></span>
                  Fechado
                </label>
                {!hours.closed && (
                  <>
                    <input
                      type="time"
                      value={hours.open}
                      onChange={(e) => handleWorkingHoursChange(day, 'open', e.target.value)}
                      className="time-input"
                    />
                    <span>às</span>
                    <input
                      type="time"
                      value={hours.close}
                      onChange={(e) => handleWorkingHoursChange(day, 'close', e.target.value)}
                      className="time-input"
                    />
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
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
                <Building2 className="header-icon glow" />
              </div>
              <h2>Cadastrar Empresa</h2>
              <p>Cadastre sua empresa no BarberApp e aumente sua clientela</p>
            </div>

            <div className="progress-bar">
              <div className="progress-steps">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className={`progress-step ${currentStep >= step ? 'active' : ''} ${currentStep > step ? 'completed' : ''}`}>
                    <div className="step-circle">
                      {currentStep > step ? <Check /> : step}
                    </div>
                    <span className="step-label">
                      {step === 1 && 'Dados da Empresa'}
                      {step === 2 && 'Localização'}
                      {step === 3 && 'Serviços'}
                      {step === 4 && 'Segurança'}
                    </span>
                  </div>
                ))}
              </div>
              <div className="progress-line">
                <div 
                  className="progress-fill" 
                  style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
                ></div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="registration-form">
              {currentStep === 1 && renderStep1()}
              {currentStep === 2 && renderStep2()}
              {currentStep === 3 && renderStep3()}
              {currentStep === 4 && renderStep4()}

              <div className="form-actions">
                {currentStep > 1 && (
                  <button type="button" className="secondary-btn" onClick={handlePrevStep}>
                    <ChevronLeft className="button-icon" />
                    Anterior
                  </button>
                )}
                
                {currentStep < 4 ? (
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
                        <Building2 className="button-icon" />
                        Cadastrar Empresa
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

export default BusinessRegistration;