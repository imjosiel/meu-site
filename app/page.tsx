'use client';

import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, MessageCircle, Send, Download, Code, Shield, Rocket, Award, ExternalLink, Maximize2, Minimize2, Heart, Menu, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6'

const personalInfo = {
  name: "Josiel Cardoso Mércio da Silva",
  title: "Desenvolvedor Fullstack",
  subtitle: "Especialista em Segurança",
  bio: "Desenvolvedor fullstack apaixonado por tecnologia e segurança. Formado em Ciência da Computação, atuo na área desde 2016, construindo soluções robustas e seguras.",
  experience: "8+ anos de experiência",
  email: "josielcardosomercio@gmail.com",
  phone: "+5555996233021",
  github: "https://github.com/imjosiel",
  linkedin: "https://www.linkedin.com/in/imjosiel/"
};

const projects = [
  {
    id: 1,
    title: "PratoPrime",
    description: "Plataforma completa para gerenciamento de restaurantes e delivery. Interface moderna e intuitiva para pedidos online.",
    tags: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    liveUrl: "https://pratoprime.vercel.app/",
    featured: true
  },
  {
    id: 2,
    title: "Mustache Barber",
    description: "Sistema de agendamento online para barbearias. Gestão completa de horários, clientes e serviços.",
    tags: ["React", "TypeScript", "Next.js", "Prisma"],
    liveUrl: "https://mustachebarber-ten.vercel.app/",
    featured: true
  }
];

const skills = [
  { category: "Frontend", items: [
    { name: "React", level: 95 },
    { name: "Next.js", level: 90 },
    { name: "TypeScript", level: 88 },
    { name: "Tailwind CSS", level: 92 },
    { name: "JavaScript", level: 95 }
  ]},
  { category: "Backend", items: [
    { name: "Node.js", level: 90 },
    { name: "Python", level: 85 },
    { name: "FastAPI", level: 82 },
    { name: "PostgreSQL", level: 88 },
    { name: "MongoDB", level: 90 }
  ]},
  { category: "Segurança", items: [
    { name: "Authentication", level: 92 },
    { name: "Encryption", level: 88 },
    { name: "Security Best Practices", level: 90 },
    { name: "Penetration Testing", level: 85 },
    { name: "OWASP", level: 87 }
  ]},
  { category: "DevOps", items: [
    { name: "Docker", level: 85 },
    { name: "Git", level: 93 },
    { name: "CI/CD", level: 82 },
    { name: "Vercel", level: 90 },
    { name: "AWS", level: 78 }
  ]}
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedProject, setExpandedProject] = useState<number | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{type: string; text: string; timestamp: Date}>>([
    { type: 'bot', text: 'Olá! Sou o assistente virtual do Josiel. Como posso ajudar você hoje?', timestamp: new Date() }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isLoadingChat, setIsLoadingChat] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const handleChatSend = async () => {
    if (!chatInput.trim() || isLoadingChat) return;
    const userMessage = { type: 'user', text: chatInput, timestamp: new Date() };
    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');
    setIsLoadingChat(true);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: chatInput })
      });
      const data = await response.json();
      setChatMessages(prev => [...prev, { type: 'bot', text: data.response || 'Desculpe, ocorreu um erro.', timestamp: new Date() }]);
    } catch {
      setChatMessages(prev => [...prev, { type: 'bot', text: 'Desculpe, ocorreu um erro.', timestamp: new Date() }]);
    }
    setIsLoadingChat(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      alert('Mensagem enviada com sucesso!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      alert('Erro ao enviar mensagem.');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-lg border-b border-magenta-500/20' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button onClick={() => scrollToSection('#inicio')} className="text-2xl font-bold bg-gradient-to-r from-magenta-500 to-purple-500 bg-clip-text text-transparent hover:scale-105 transition-transform">
              HIDRA SISTEMAS
            </button>
            <nav className="hidden md:flex items-center space-x-8">
              {['Início', 'Sobre', 'Projetos', 'Habilidades', 'Contato'].map((item) => (
                <button key={item} onClick={() => scrollToSection(`#${item.toLowerCase()}`)} className="text-gray-300 hover:text-magenta-400 transition-colors duration-200 text-sm font-medium">
                  {item}
                </button>
              ))}
            </nav>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-white hover:text-magenta-400">
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          {isMobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 space-y-3">
              {['Início', 'Sobre', 'Projetos', 'Habilidades', 'Contato'].map((item) => (
                <button key={item} onClick={() => scrollToSection(`#${item.toLowerCase()}`)} className="block w-full text-left text-gray-300 hover:text-magenta-400 transition-colors duration-200 py-2 px-4 rounded-lg hover:bg-magenta-500/10">
                  {item}
                </button>
              ))}
            </nav>
          )}
        </div>
      </header>

      {/* Hero */}
      <section id="inicio" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black pt-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-magenta-500/20 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block mb-6 px-4 py-2 bg-magenta-500/10 border border-magenta-500/30 rounded-full">
              <p className="text-magenta-400 text-sm font-medium">👋 Bem-vindo ao meu portfólio</p>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent">{personalInfo.name}</h1>
            <div className="mb-8">
              <h2 className="text-2xl md:text-4xl font-semibold text-magenta-400 mb-2">{personalInfo.title}</h2>
              <p className="text-xl md:text-2xl text-purple-400">{personalInfo.subtitle}</p>
            </div>
            <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">{personalInfo.experience} construindo aplicações web modernas, seguras e escaláveis.</p>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <button onClick={() => scrollToSection('#contato')} className="bg-gradient-to-r from-magenta-500 to-purple-600 hover:from-magenta-600 hover:to-purple-700 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-magenta-500/50 flex items-center gap-2">
                <Mail size={20} /> Entre em Contato
              </button>
              <button onClick={() => window.open(personalInfo.github, '_blank')} className="border-2 border-magenta-500 text-magenta-400 hover:bg-magenta-500/10 font-semibold px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105 flex items-center gap-2">
                <Download size={20} /> Ver Projetos
              </button>
            </div>
            <div className="flex justify-center gap-6">
              {[
                { icon: Github, link: personalInfo.github },
                { icon: Linkedin, link: personalInfo.linkedin },
                { icon: Mail, link: `mailto:${personalInfo.email}` }
              ].map((social, i) => (
                <a key={i} href={social.link} target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-800/50 border border-gray-700 rounded-full hover:border-magenta-500 hover:bg-magenta-500/10 transition-all duration-300 hover:scale-110">
                  <social.icon className="text-gray-400 hover:text-magenta-400" size={24} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="sobre" className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Sobre <span className="bg-gradient-to-r from-magenta-500 to-purple-500 bg-clip-text text-transparent">Mim</span></h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Conheça um pouco mais sobre minha jornada e experiência</p>
          </div>
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div className="relative">
                <div className="relative z-10 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-magenta-500/30 shadow-2xl shadow-magenta-500/20">
                  <div className="flex items-center justify-center w-full h-64 md:h-80 bg-gradient-to-br from-magenta-500/20 to-purple-500/20 rounded-xl">
                    <Code size={120} className="text-magenta-400" />
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-6">Desenvolvedor Fullstack & Especialista em Segurança</h3>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>{personalInfo.bio}</p>
                  <p>Com formação em <span className="text-magenta-400 font-semibold">Ciência da Computação</span> e atuando desde <span className="text-magenta-400 font-semibold">2016</span>, trago uma combinação única de habilidades técnicas e visão estratégica.</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Code, title: '8+ Anos', desc: 'Experiência em Desenvolvimento' },
                { icon: Shield, title: 'Segurança', desc: 'Especialista em Proteção de Dados' },
                { icon: Rocket, title: 'Projetos', desc: 'Aplicações em Produção' },
                { icon: Award, title: 'Graduação', desc: 'Ciência da Computação' }
              ].map((item, i) => (
                <div key={i} className="bg-gray-800/50 border border-gray-700 hover:border-magenta-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-magenta-500/20 p-6 rounded-xl text-center group hover:scale-105">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-magenta-500/10 rounded-full group-hover:bg-magenta-500/20 transition-colors duration-300">
                      <item.icon className="text-magenta-400" size={28} />
                    </div>
                  </div>
                  <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projetos" className="py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Meus <span className="bg-gradient-to-r from-magenta-500 to-purple-500 bg-clip-text text-transparent">Projetos</span></h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Aplicações reais em produção</p>
          </div>
          <div className="max-w-6xl mx-auto space-y-8">
            {projects.map((project) => (
              <div key={project.id} className="bg-gray-800/50 border border-gray-700 hover:border-magenta-500/50 transition-all duration-300 overflow-hidden rounded-xl group">
                <div className="grid md:grid-cols-2 gap-6 p-6">
                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <h3 className="text-2xl md:text-3xl font-bold">{project.title}</h3>
                        {project.featured && (
                          <span className="bg-magenta-500/20 text-magenta-400 border border-magenta-500/50 px-2 py-1 rounded text-xs">Destaque</span>
                        )}
                      </div>
                      <p className="text-gray-300 mb-6">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map((tag, i) => (
                          <span key={i} className="border border-gray-600 text-gray-300 px-3 py-1 rounded text-sm">{tag}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => window.open(project.liveUrl, '_blank')} className="bg-gradient-to-r from-magenta-500 to-purple-600 hover:from-magenta-600 hover:to-purple-700 text-white px-6 py-2 rounded-lg flex items-center gap-2">
                        <ExternalLink size={18} /> Ver Projeto
                      </button>
                      <button onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)} className="border border-magenta-500 text-magenta-400 hover:bg-magenta-500/10 px-6 py-2 rounded-lg flex items-center gap-2">
                        {expandedProject === project.id ? <><Minimize2 size={18} /> Minimizar</> : <><Maximize2 size={18} /> Expandir</>}
                      </button>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="relative bg-gray-900 rounded-lg overflow-hidden border border-gray-700">
                      <div className="h-8 bg-gray-800 flex items-center px-3 gap-2 border-b border-gray-700">
                        <div className="flex gap-1.5">
                          <div className="w-3 h-3 rounded-full bg-red-500"></div>
                          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                          <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>
                      </div>
                      <iframe src={project.liveUrl} title={project.title} className={`w-full transition-all ${expandedProject === project.id ? 'h-[600px]' : 'h-[300px]'}`} style={{ border: 'none' }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="habilidades" className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Minhas <span className="bg-gradient-to-r from-magenta-500 to-purple-500 bg-clip-text text-transparent">Habilidades</span></h2>
          </div>
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
            {skills.map((category, i) => (
              <div key={i} className="bg-gray-800/50 border border-gray-700 p-8 rounded-xl">
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                  <span className="w-2 h-8 bg-gradient-to-b from-magenta-500 to-purple-500 rounded-full mr-3"></span>
                  {category.category}
                </h3>
                <div className="space-y-6">
                  {category.items.map((skill, j) => (
                    <div key={j}>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-200">{skill.name}</span>
                        <span className="text-magenta-400">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-magenta-500 to-purple-600 transition-all duration-500" style={{ width: `${skill.level}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contato" className="py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Entre em <span className="bg-gradient-to-r from-magenta-500 to-purple-500 bg-clip-text text-transparent">Contato</span></h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-800/50 border border-gray-700 p-8 md:p-12 rounded-xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white font-medium mb-2">Nome</label>
                    <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required className="w-full bg-gray-900/50 border border-gray-700 text-white rounded-lg px-4 py-3 focus:border-magenta-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-white font-medium mb-2">Email</label>
                    <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required className="w-full bg-gray-900/50 border border-gray-700 text-white rounded-lg px-4 py-3 focus:border-magenta-500 focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Assunto</label>
                  <input type="text" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} required className="w-full bg-gray-900/50 border border-gray-700 text-white rounded-lg px-4 py-3 focus:border-magenta-500 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Mensagem</label>
                  <textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} required rows={6} className="w-full bg-gray-900/50 border border-gray-700 text-white rounded-lg px-4 py-3 focus:border-magenta-500 focus:outline-none resize-none" />
                </div>
                <button type="submit" disabled={isSubmitting} className="w-full bg-gradient-to-r from-magenta-500 to-purple-600 hover:from-magenta-600 hover:to-purple-700 text-white font-semibold py-4 rounded-lg flex items-center justify-center gap-2">
                  {isSubmitting ? 'Enviando...' : <><Send size={20} /> Enviar Mensagem</>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-12">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-magenta-500 to-purple-500 bg-clip-text text-transparent mb-3">HIDRA SISTEMAS</h3>
            <p className="text-gray-400 text-sm mb-4">© 2024 {personalInfo.name}. Todos os direitos reservados.</p>
            <p className="text-gray-400 text-sm flex items-center justify-center gap-2">Feito com <Heart className="text-magenta-500" size={16} fill="currentColor" /> e muito café</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Button */}
      <button onClick={() => window.open(`https://wa.me/${personalInfo.phone.replace(/\D/g, '')}?text=${encodeURIComponent('Olá! Vi seu portfólio e gostaria de conversar.')}`, '_blank')} className="fixed bottom-6 left-4 z-50 bg-green-500 hover:bg-green-600 text-white shadow-lg px-3 py-3 rounded-full flex items-center gap-2">
        {/*<MessageCircle size={24} />*/}
        <FaWhatsapp size={24}/>
        {/*<span className="font-semibold">WhatsApp</span>*/}
      </button>

      {/* Chatbot */}
      {!isChatOpen ? (
        <button onClick={() => setIsChatOpen(true)} className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-magenta-500 to-purple-600 shadow-lg flex items-center justify-center">
          <MessageCircle size={24} />
        </button>
      ) : (
        <div className="fixed bottom-6 right-6 z-50 w-96 h-[500px] bg-gray-900 border border-gray-700 shadow-2xl flex flex-col rounded-xl overflow-hidden">
          <div className="bg-gradient-to-r from-magenta-500 to-purple-600 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <MessageCircle size={20} />
              </div>
              <div>
                <h3 className="text-white font-semibold">Assistente Virtual</h3>
                <p className="text-white/80 text-xs">Online agora</p>
              </div>
            </div>
            <button onClick={() => setIsChatOpen(false)} className="text-white p-2 rounded">
              <X size={20} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-lg p-3 ${msg.type === 'user' ? 'bg-gradient-to-r from-magenta-500 to-purple-600 text-white' : 'bg-gray-800 text-gray-200 border border-gray-700'}`}>
                  <p className="text-sm">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 bg-gray-800 border-t border-gray-700">
            <div className="flex gap-2">
              <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleChatSend()} placeholder="Digite..." className="flex-1 bg-gray-900 border border-gray-700 text-white rounded-lg px-4 py-2 focus:outline-none" />
              <button onClick={handleChatSend} disabled={isLoadingChat} className="bg-gradient-to-r from-magenta-500 to-purple-600 text-white px-4 py-2 rounded-lg">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
