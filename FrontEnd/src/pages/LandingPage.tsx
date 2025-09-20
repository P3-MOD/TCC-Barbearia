import React, { useEffect, useState } from 'react';
import { Scissors, Star, MapPin, Award, Clock, Users, Shield, Phone, Mail,Instagram, Facebook, ArrowRight, Sparkles, Crown, Zap, Heart, CheckCircle, TrendingUp, Calendar, Search, Filter, ChevronRight } from 'lucide-react';
import './LandingPage.css';
import { useNavigate, Route } from 'react-router-dom';

export function LandingPage() {

    const [isVisible, setIsVisible] = useState(false);
    const navigate = useNavigate();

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

  const testimonials = [
    {
      name: 'Carlos Silva',
      comment: 'App incrível! Consegui agendar rapidamente na melhor barbearia da região. Super recomendo!',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
    },
    {
      name: 'João Santos',
      comment: 'Praticidade total! Vejo as avaliações, comparo preços e ainda consigo agendar pelo app. Perfeito!',
      avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
    },
    {
      name: 'Pedro Lima',
      comment: 'Nunca mais vou precisar ligar para agendar. O app é muito fácil de usar e as barbearias são ótimas!',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
    }
  ];

  const features = [
    {
      icon: Search,
      title: 'Encontre Barbearias',
      description: 'Descubra as melhores da sua região'
    },
    {
      icon: Calendar,
      title: 'Agendamento Fácil',
      description: 'Reserve seu horário em segundos'
    },
    {
      icon: Star,
      title: 'Avaliações Reais',
      description: 'Veja opiniões de outros clientes'
    },
    {
      icon: MapPin,
      title: 'Localização Precisa',
      description: 'Encontre a barbearia mais próxima'
    }
  ];

  return (
    <div className={`landing-container ${isVisible ? 'visible' : ''}`}>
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

      <header className="landing-header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon-wrapper">
              <Scissors className="logo-icon rotating" />
            </div>
            <h1>BarberApp</h1>
          </div>
          <div className="header-info">
          </div>
        </div>
      </header>

      <main className="main-content">
        <section className="hero-section">
          <div className="hero-content scroll-animate">
            <div className="hero-text">
              <h2 className="hero-title">
                Agende seu Corte na 
                <span className="highlight"> Melhor Barbearia</span>
              </h2>
              <p className="hero-description">
                Encontre e agende serviços nas melhores barbearias da sua região. 
                Compare preços, veja avaliações e reserve seu horário de forma rápida e prática.
              </p>
              
              <div className="hero-features">
                {features.map((feature, index) => (
                  <div key={index} className="feature-item">
                    <feature.icon className="feature-icon glow" />
                    <div className="feature-text">
                      <h4>{feature.title}</h4>
                      <span>{feature.description}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cta-buttons">
                <button className="primary-cta" onClick={() => navigate("/login")}>
                  <Search className="button-icon" /> Encontrar Barbearias
                </button>
                <button className="secondary-cta" onClick={() => document.getElementById("funcionamento")?.scrollIntoView({ behavior: "smooth" })}>
                  Como Funciona
                  <ArrowRight className="button-icon slide" /> 
                </button>
              </div>
            </div>
            
            <div className="hero-image">
              <div className="image-wrapper">
                <img src="https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop" alt="Barbearia Premium" />
              </div>
            </div>
          </div>
        </section>

        <section className="about-section" id="funcionamento">
          <div className="about-content scroll-animate-left">
            <div className="about-text">
              <h3>Como Funciona o BarberApp</h3>
              <p>
                O BarberApp conecta você às melhores barbearias da sua região de forma simples e prática. 
                Nossa plataforma permite que você encontre, compare e agende serviços com apenas alguns cliques.
              </p>
              <p>
                Todas as barbearias são verificadas e avaliadas por clientes reais, garantindo que você 
                sempre tenha a melhor experiência possível.
              </p>
              
              <div className="stats">
                <div className="stat-item">
                  <div className="stat-number">150+</div>
                  <div className="stat-label">Barbearias Parceiras</div>
                  <Scissors className="stat-icon" />
                </div>
                <div className="stat-item">
                  <div className="stat-number">25k+</div>
                  <div className="stat-label">Agendamentos Realizados</div>
                  <Calendar className="stat-icon" />
                </div>
                <div className="stat-item">
                  <div className="stat-number">4.9</div>
                  <div className="stat-label">Avaliação Média</div>
                  <Star className="stat-icon" />
                </div>
              </div>
            </div>
            
            <div className="about-image scroll-animate-right">
              <div className="image-grid">
                <img src="https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop" alt="Interface do App" />
                <img src="https://images.pexels.com/photos/8142019/pexels-photo-8142019.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop" alt="Agendamento Fácil" />
                <img src="https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop" alt="Interface do App" />
                <img src="https://images.pexels.com/photos/8142019/pexels-photo-8142019.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop" alt="Agendamento Fácil" />
              </div>
            </div>
          </div>
        </section>

        <section className="testimonials-section scroll-animate">
          <div className="section-header">
            <h3>O que nossos usuários dizem</h3>
            <p>Depoimentos reais de quem já usa o BarberApp para agendar seus cortes</p>
          </div>
          
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card scroll-animate" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="testimonial-header">
                  <div className="testimonial-avatar">
                    <img src={testimonial.avatar} alt={testimonial.name} />
                  </div>
                  <div className="testimonial-info">
                    <h4>{testimonial.name}</h4>
                  </div>
                </div>
                <p>"{testimonial.comment}"</p>
                <CheckCircle className="verified-icon" />
              </div>
            ))}
          </div>
        </section>

        <section className="cta-section">
          <div className="cta-content scroll-animate-scale">
            <div className="cta-icon-wrapper">
              <Calendar className="cta-main-icon" />
              <div className="icon-glow"></div>
            </div>
            <h3>Pronto para Agendar seu Próximo Corte?</h3>
            <p>
              Junte-se a milhares de usuários que já descobriram a forma mais fácil de 
              agendar serviços em barbearias. Baixe o app e tenha acesso às melhores barbearias da sua região!
            </p>
            <div className="cta-buttons">
              <button className="secondary-cta large" onClick={() => navigate("/Login")}>
                <Search className="button-icon" />
                Começar Agora
                <div className="button-glow"></div>
              </button>
              <button className="secondary-cta large"  
                      onClick={() => window.open(`https://wa.me/${+5537998665094}?text=${encodeURIComponent('Olá, gostaria de saber mais sobre o BarberApp!')}`, "_blank")}>
                <Phone className="button-icon" />
                Falar Conosco
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-footer scroll-animate">
        <div className="footer-content">
          <div className="footer-section">
            <div className="logo">
              <div className="logo-icon-wrapper">
                <Scissors className="logo-icon" />
              </div>
              <h3>BarberApp</h3>
            </div>
            <p>A plataforma que conecta você às melhores barbearias da sua região. Agende com praticidade e qualidade garantida.</p>
            <div className="social-links">
              <a href="#" className="social-link">
                <Instagram className="social-icon" />
              </a>
              <a href="#" className="social-link">
                <Facebook className="social-icon" />
              </a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Contato</h4>
            <div className="contact-info">
              <div className="contact-item">
                <MapPin className="contact-icon" />
                <span>Arcos, MG - Brasil</span>
              </div>
              <div className="contact-item">
                <Phone className="contact-icon" />
                <span>(37) 99866-5094</span>
              </div>
              <div className="contact-item">
                <Mail className="contact-icon" />
                <span>contato@barberapp.com</span>
              </div>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Para Barbearias</h4>
            <div className="schedule">
              <div className="schedule-item">
                <Scissors className="schedule-icon" />
                <div>
                  <p><strong>Cadastre sua barbearia</strong></p>
                  <p>Aumente sua clientela com o BarberApp</p>
                  <p><strong>Suporte:</strong> 24/7</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 BarberApp. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;