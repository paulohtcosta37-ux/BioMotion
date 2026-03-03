import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Activity, Heart, ShieldCheck, UserCheck, MapPin, Phone, Instagram, ArrowRight, CheckCircle2, Menu, X } from 'lucide-react';

const WHATSAPP_LINK = "https://wa.me/5531982367804?text=Olá! Gostaria de agendar uma avaliação na BioMotion.";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-biomotion-bg text-biomotion-text font-sans selection:bg-biomotion-accent selection:text-white">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <Activity className="h-8 w-8 text-biomotion-primary" />
              <span className="font-display font-bold text-2xl text-biomotion-primary tracking-tight">
                Bio<span className="text-biomotion-accent">Motion</span>
              </span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#servicos" className="text-sm font-medium text-gray-600 hover:text-biomotion-primary transition-colors">Serviços</a>
              <a href="#diferenciais" className="text-sm font-medium text-gray-600 hover:text-biomotion-primary transition-colors">Diferenciais</a>
              <a href="#sobre" className="text-sm font-medium text-gray-600 hover:text-biomotion-primary transition-colors">Sobre</a>
              <a href="#contato" className="text-sm font-medium text-gray-600 hover:text-biomotion-primary transition-colors">Contato</a>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-biomotion-primary hover:bg-biomotion-secondary text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-sm hover:shadow-md flex items-center gap-2"
              >
                Agendar Avaliação
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 p-2">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-6 shadow-lg">
            <div className="flex flex-col space-y-2">
              <a href="#servicos" onClick={() => setIsMenuOpen(false)} className="px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">Serviços</a>
              <a href="#diferenciais" onClick={() => setIsMenuOpen(false)} className="px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">Diferenciais</a>
              <a href="#sobre" onClick={() => setIsMenuOpen(false)} className="px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">Sobre</a>
              <a href="#contato" onClick={() => setIsMenuOpen(false)} className="px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">Contato</a>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 bg-biomotion-primary text-white px-6 py-3 rounded-full font-medium text-center"
              >
                Agendar Avaliação
              </a>
            </div>
          </div>
        )}
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-2xl"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-biomotion-secondary/10 text-biomotion-primary font-medium text-sm mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-biomotion-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-biomotion-accent"></span>
                  </span>
                  Clínica Especializada em Belo Horizonte
                </div>
                <h1 className="text-5xl lg:text-6xl font-display font-bold text-gray-900 leading-[1.1] mb-6">
                  Recupere sua <span className="text-biomotion-primary">liberdade</span> de movimento.
                </h1>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Fisioterapia especializada e atendimento humanizado. Focamos no alívio de dores, reabilitação e bem-estar para você viver com mais qualidade e autonomia.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-biomotion-accent hover:bg-[#008f5a] text-white px-8 py-4 rounded-full font-medium text-lg transition-all shadow-lg shadow-biomotion-accent/30 flex items-center justify-center gap-2"
                  >
                    Agendar Avaliação <ArrowRight className="h-5 w-5" />
                  </a>
                  <a 
                    href="#servicos"
                    className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 px-8 py-4 rounded-full font-medium text-lg transition-all flex items-center justify-center"
                  >
                    Conhecer Tratamentos
                  </a>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-biomotion-primary/20 to-biomotion-accent/20 rounded-3xl transform rotate-3 scale-105"></div>
                <img 
                  src="https://lh3.googleusercontent.com/p/AF1QipP9TilKtFOzHVGizxQ0Tfmf0Xg3FXU_ku77Vqw=s1200" 
                  alt="Atendimento de Fisioterapia na BioMotion" 
                  className="relative rounded-3xl shadow-2xl object-cover w-full h-[400px] lg:h-[500px]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce">
                  <div className="bg-green-100 p-3 rounded-full text-biomotion-accent">
                    <Heart className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Atendimento</p>
                    <p className="text-gray-900 font-bold">Humanizado</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Differentials Section */}
        <section id="diferenciais" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Por que escolher a BioMotion?</h2>
              <p className="text-gray-600 text-lg">Nosso compromisso é com a sua recuperação completa, oferecendo um ambiente acolhedor e profissionais altamente capacitados.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Heart, title: "Atendimento Humanizado", desc: "Cuidado atencioso, empático e focado nas suas necessidades individuais." },
                { icon: ShieldCheck, title: "Alta Qualificação", desc: "Profissionais experientes e atualizados com as melhores práticas clínicas." },
                { icon: Activity, title: "Recuperação Completa", desc: "Foco na restauração integral dos seus movimentos e alívio da dor." },
                { icon: UserCheck, title: "Acompanhamento", desc: "Orientações personalizadas para o seu dia a dia e prevenção de novas lesões." }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-biomotion-bg rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-shadow"
                >
                  <div className="bg-white w-14 h-14 rounded-xl flex items-center justify-center shadow-sm mb-6 text-biomotion-primary">
                    <item.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="servicos" className="py-20 bg-biomotion-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Nossos Tratamentos</h2>
                <p className="text-gray-600 text-lg">Abordagens terapêuticas personalizadas para devolver sua qualidade de vida.</p>
              </div>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-biomotion-primary font-medium hover:text-biomotion-secondary flex items-center gap-2">
                Falar com um especialista <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "Fisioterapia Ortopédica e Traumatológica",
                  desc: "Tratamento especializado para lesões ósseas, musculares e articulares, promovendo uma recuperação segura e eficaz.",
                  img: "https://lh3.googleusercontent.com/p/AF1QipM3V8Qacqr8cT2U3UibmRED-TnfIAP_YvktSL4=s800"
                },
                {
                  title: "Reabilitação Motora e Pós-operatória",
                  desc: "Cuidado intensivo e direcionado para restaurar sua autonomia e força após procedimentos cirúrgicos.",
                  img: "https://lh3.googleusercontent.com/p/AF1QipNjX24pb6_EMgpxEzpKiDbf2HMsCgV_JCUWO8Q=s800"
                },
                {
                  title: "Prevenção de Lesões",
                  desc: "Programas de fortalecimento e orientações posturais para manter uma vida ativa, saudável e sem riscos.",
                  img: "https://lh3.googleusercontent.com/p/AF1QipO9cbZkuXtjMzC7fYeZuXA_B6g_6xDKi1FC7S0=s800"
                },
                {
                  title: "Tratamento de Dores Crônicas e Agudas",
                  desc: "Abordagens terapêuticas avançadas para identificar a causa e proporcionar alívio duradouro para suas dores.",
                  img: "https://lh3.googleusercontent.com/p/AF1QipPd5yrH0-RU5O0w0_7LLho1R7lhI8UOuL-IVxs=s800"
                }
              ].map((service, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col sm:flex-row"
                >
                  <div className="sm:w-2/5 h-56 sm:h-auto overflow-hidden">
                    <img 
                      src={service.img} 
                      alt={service.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6 sm:w-3/5 flex flex-col justify-center">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm">{service.desc}</p>
                    <ul className="space-y-2 mt-auto">
                      <li className="flex items-center gap-2 text-sm text-gray-500">
                        <CheckCircle2 className="h-4 w-4 text-biomotion-accent" /> Avaliação detalhada
                      </li>
                      <li className="flex items-center gap-2 text-sm text-gray-500">
                        <CheckCircle2 className="h-4 w-4 text-biomotion-accent" /> Plano personalizado
                      </li>
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About Professional Section */}
        <section id="sobre" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-biomotion-primary rounded-3xl overflow-hidden shadow-2xl">
              <div className="grid lg:grid-cols-2">
                <div className="p-10 lg:p-16 flex flex-col justify-center text-white">
                  <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Conheça a Dra. Andressa</h2>
                  <p className="text-biomotion-bg/90 text-lg mb-6 leading-relaxed">
                    Fisioterapeuta apaixonada por transformar vidas através do movimento. Com vasta experiência em reabilitação motora e tratamento de dores, a Dra. Andressa lidera a BioMotion com um propósito claro: oferecer um cuidado que vai além dos sintomas, olhando para o paciente de forma integral.
                  </p>
                  <p className="text-biomotion-bg/90 text-lg mb-8 leading-relaxed">
                    "Acreditamos que cada paciente tem uma história única. Nosso papel é ouvir, entender e aplicar as melhores técnicas para que você volte a fazer o que ama, sem limitações."
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm flex-1 min-w-[120px]">
                      <p className="text-2xl font-bold text-white">100%</p>
                      <p className="text-sm text-biomotion-bg/80">Foco no Paciente</p>
                    </div>
                    <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm flex-1 min-w-[120px]">
                      <p className="text-2xl font-bold text-white">+ Qualidade</p>
                      <p className="text-sm text-biomotion-bg/80">de Vida</p>
                    </div>
                  </div>
                </div>
                <div className="h-80 lg:h-auto relative">
                  <img 
                    src="https://lh3.googleusercontent.com/p/AF1QipOCNnAVm6osYe3XtfwxZOI3Q8LH2Yrs_9_kwzI=s1200" 
                    alt="Dra. Andressa - Fisioterapeuta" 
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-biomotion-bg relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(var(--color-biomotion-primary) 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-6">Pronto para dar o primeiro passo?</h2>
            <p className="text-xl text-gray-600 mb-10">Agende sua avaliação e descubra como a fisioterapia personalizada pode transformar sua rotina.</p>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-biomotion-accent hover:bg-[#008f5a] text-white px-10 py-5 rounded-full font-bold text-lg transition-all shadow-xl shadow-biomotion-accent/20 hover:scale-105"
            >
              <Phone className="h-6 w-6" />
              Agendar via WhatsApp
            </a>
          </div>
        </section>

        {/* Location Section */}
        <section className="w-full h-[400px] bg-gray-200 relative">
          <iframe 
            src="https://www.google.com/maps?q=Av.+Pres.+Tancredo+Neves,+2640+-+Belo+Horizonte,+MG,+Brasil&output=embed"
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização da Clínica BioMotion"
            className="absolute inset-0 w-full h-full grayscale-[20%] contrast-[1.1] opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
          ></iframe>
        </section>
      </main>

      {/* Footer */}
      <footer id="contato" className="bg-gray-900 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Activity className="h-8 w-8 text-biomotion-accent" />
                <span className="font-display font-bold text-2xl tracking-tight">
                  Bio<span className="text-biomotion-accent">Motion</span>
                </span>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                Clínica de fisioterapia em Belo Horizonte focada em reabilitação motora, alívio de dores e bem-estar.
              </p>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/explore/search/keyword/?q=fisioterapia%20bh%20biomotion" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-3 rounded-full hover:bg-biomotion-accent transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6 font-display">Contato</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-gray-400">
                  <MapPin className="h-5 w-5 text-biomotion-accent shrink-0 mt-1" />
                  <span>Av. Pres. Tancredo Neves, 2640<br/>Belo Horizonte, MG, Brasil</span>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <Phone className="h-5 w-5 text-biomotion-accent shrink-0" />
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    +55 31 98236-7804
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6 font-display">Horário de Funcionamento</h3>
              <ul className="space-y-3 text-gray-400">
                <li className="flex justify-between border-b border-gray-800 pb-2">
                  <span>Segunda - Sexta</span>
                  <span>08:00 - 19:00</span>
                </li>
                <li className="flex justify-between border-b border-gray-800 pb-2">
                  <span>Sábado</span>
                  <span>08:00 - 12:00</span>
                </li>
                <li className="flex justify-between pb-2">
                  <span>Domingo</span>
                  <span>Fechado</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} BioMotion Clínica de Fisioterapia. Todos os direitos reservados.</p>
            <p>Desenvolvido com excelência.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
