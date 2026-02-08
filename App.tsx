
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, 
  Terminal as TerminalIcon, 
  Sparkles, 
  Github, 
  Linkedin, 
  Twitter,
  ExternalLink,
  ArrowUpRight,
  Cpu,
  X,
  SendHorizontal,
  Command
} from 'lucide-react';
import { PROJECTS, TECH_STACK, SOFT_SKILLS } from './constants';
import { getTerminalResponse } from './services/gemini';
import { TerminalLog } from './types';

const App: React.FC = () => {
  const [logs, setLogs] = useState<TerminalLog[]>([
    { type: 'system', content: 'SISTEMA_NOVA v4.0.2 [CONECTADO]', timestamp: new Date().toLocaleTimeString() },
    { type: 'system', content: 'Interface Neural ativa. Digite "help" para listar os comandos aceitos.', timestamp: new Date().toLocaleTimeString() },
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isExpanded) {
      logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, isExpanded]);

  const handleTerminalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const command = input.trim().toLowerCase();
    if (!command || isProcessing) return;

    const userMsg: TerminalLog = { type: 'input', content: input, timestamp: new Date().toLocaleTimeString() };
    setLogs(prev => [...prev, userMsg]);
    setInput('');
    setIsProcessing(true);
    setIsExpanded(true);

    // Specific Command Logic
    if (command === 'help' || command === 'ajuda') {
      setTimeout(() => {
        setLogs(prev => [...prev, { 
          type: 'output', 
          content: 'COMANDOS DISPONÍVEIS:\n• "skills"   - Exibir stack tecnológica principal\n• "projects" - Resumo de obras digitais em destaque\n• "bio"      - Filosofia de design e trajetória\n• "clear"    - Limpar histórico do terminal\n\nOu faça qualquer pergunta direta sobre minha experiência.', 
          timestamp: new Date().toLocaleTimeString() 
        }]);
        setIsProcessing(false);
      }, 400);
      return;
    }

    if (command === 'skills') {
      setTimeout(() => {
        setLogs(prev => [...prev, { 
          type: 'output', 
          content: 'STACK TÉCNICA:\n- Front-end: React, TypeScript, Next.js, Tailwind CSS\n- IA Core: Gemini API, Vercel AI SDK, OpenAI, Prompt Engineering\n- Motion: Framer Motion, Three.js\n- DevOps: Vercel, Docker, CI/CD Pipelines', 
          timestamp: new Date().toLocaleTimeString() 
        }]);
        setIsProcessing(false);
      }, 400);
      return;
    }

    if (command === 'projects') {
      setTimeout(() => {
        setLogs(prev => [...prev, { 
          type: 'output', 
          content: 'PROJETOS EM DESTAQUE:\n1. Neural Dashboard (Análise Preditiva)\n2. Quantum CMS (Blockchain Headless)\n3. Aether Engine (Visualização 3D WebGPU)\n4. Lumina CRM (Inteligência de Voz)\n\nRole a página para ver os detalhes visuais de cada um.', 
          timestamp: new Date().toLocaleTimeString() 
        }]);
        setIsProcessing(false);
      }, 400);
      return;
    }

    if (command === 'bio') {
      setTimeout(() => {
        setLogs(prev => [...prev, { 
          type: 'output', 
          content: 'FILOSOFIA:\n"Acredito que a IA não substitui o design; ela o eleva."\n\nMinha trajetória é focada em criar pontes entre complexidade técnica e simplicidade estética, focando em interfaces que parecem orgânicas e inteligentes.', 
          timestamp: new Date().toLocaleTimeString() 
        }]);
        setIsProcessing(false);
      }, 400);
      return;
    }

    if (command === 'clear' || command === 'cls') {
      setTimeout(() => {
        setLogs([{ type: 'system', content: 'TERMINAL_RESETADO_COM_SUCESSO', timestamp: new Date().toLocaleTimeString() }]);
        setIsProcessing(false);
      }, 200);
      return;
    }

    // AI Fallback for natural language
    const response = await getTerminalResponse(input);
    const aiMsg: TerminalLog = { type: 'output', content: response, timestamp: new Date().toLocaleTimeString() };
    setLogs(prev => [...prev, aiMsg]);
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen relative selection:bg-cyan-500/30">
      {/* Background Glow */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full -z-10" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full -z-10" />

      {/* Navbar */}
      <nav className="sticky top-0 z-50 px-6 py-4 flex justify-center">
        <div className="max-w-7xl w-full glass px-8 py-3 rounded-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center font-bold text-black text-sm">
              N
            </div>
            <span className="font-bold text-xl tracking-tight hidden sm:block">NOVA</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#about" className="hover:text-cyan-400 transition-colors">Experience</a>
            <a href="#tech" className="hover:text-cyan-400 transition-colors">Tech</a>
          </div>

          <button className="relative group px-5 py-2 rounded-full text-sm font-semibold overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 opacity-80 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 bg-white/20 blur-sm scale-95 opacity-0 group-hover:opacity-100 transition-all duration-500" />
            <span className="relative z-10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Disponível
            </span>
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-20 pb-40">
        
        {/* Hero Section */}
        <section className="grid lg:grid-cols-2 gap-16 items-center mb-40 min-h-[70vh]">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-cyan-400 mb-6 uppercase tracking-widest">
              <Sparkles className="w-3 h-3" />
              Front-end & AI Specialist
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-extrabold leading-tight mb-8">
              Engenheiro de <br />
              <span className="neon-text">Interfaces</span> <br />
              Inteligentes
            </h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-lg mb-10 leading-relaxed">
              Arquiteto de experiências digitais de luxo, fundindo design de vanguarda com inteligência artificial generativa.
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <button className="px-8 py-4 rounded-xl bg-white text-black font-bold flex items-center gap-2 hover:bg-cyan-400 transition-all group shadow-lg shadow-white/5">
                Explorar Projetos
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
              <div className="flex gap-4">
                {[Github, Linkedin, Twitter].map((Icon, i) => (
                  <button key={i} className="w-14 h-14 rounded-xl glass flex items-center justify-center hover:bg-white/10 transition-colors">
                    <Icon className="w-6 h-6" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: 'spring' }}
            className="relative flex justify-center"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-[450px] md:h-[450px]">
              <div className="absolute inset-0 border-2 border-dashed border-cyan-500/20 rounded-full animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-4 border border-purple-500/30 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
              <div className="absolute inset-10 sm:inset-12 glass rounded-3xl overflow-hidden group shadow-[0_0_50px_rgba(34,211,238,0.2)]">
                <img 
                  src="https://picsum.photos/seed/developer/800/800" 
                  alt="Developer" 
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass p-4 rounded-xl border border-white/20">
                    <p className="text-xs uppercase tracking-tighter text-slate-500 mb-1 font-mono tracking-widest">Core Status</p>
                    <p className="text-sm font-mono text-cyan-400 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                      Neural_Active.bin
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Bento Grid Projects */}
        <section id="projects" className="mb-40">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-5xl font-bold mb-4 tracking-tight">Obras <span className="neon-text">Digitais</span></h2>
              <p className="text-slate-400 text-lg">Uma curadoria de sistemas que definem o futuro.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
            {PROJECTS.map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -5 }}
                className={`${project.span} glass rounded-3xl overflow-hidden group relative border-white/5`}
              >
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-[#020202] to-transparent">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex flex-wrap gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {project.tech.map((t, i) => (
                        <span key={i} className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                          {t}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                    <a href={project.link} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white hover:text-cyan-400 transition-colors">
                      Explorar Caso <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Galactic Tech Stack */}
        <section id="tech" className="mb-40 py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent" />
          <div className="relative z-10 text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">Galactic <span className="text-cyan-400">Tech Stack</span></h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 items-center justify-items-center">
            {TECH_STACK.map((tech, i) => (
              <motion.div
                key={i}
                initial={{ y: 0 }}
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4 + Math.random() * 2, repeat: Infinity, ease: "easeInOut", delay: tech.delay }}
                className="flex flex-col items-center gap-4 group cursor-default"
              >
                <div className="w-20 h-20 glass rounded-full flex items-center justify-center border border-white/10 group-hover:border-cyan-500/50 transition-all bg-white/[0.02]">
                  {tech.icon}
                </div>
                <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Soft Skills Section */}
        <section id="about" className="mb-40">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-4xl font-bold mb-8">Habilidades <span className="text-purple-500">Adaptativas</span></h2>
              <div className="grid sm:grid-cols-1 gap-4">
                {SOFT_SKILLS.map((skill, i) => (
                  <div key={i} className="glass p-6 rounded-2xl flex items-center gap-6 border border-white/10 hover:border-purple-500/50 transition-colors group">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
                      {skill.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-lg">{skill.name}</h4>
                      <div className="h-1 w-full bg-white/5 rounded-full mt-2 overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: '100%' }} transition={{ duration: 1.5, delay: i * 0.2 }} className="h-full bg-gradient-to-r from-purple-500 to-cyan-500" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="glass p-8 sm:p-12 rounded-[40px] border border-white/10 relative overflow-hidden">
              <Sparkles className="absolute top-8 right-8 w-12 h-12 text-cyan-400 opacity-20" />
              <h3 className="text-2xl font-bold mb-6 italic text-slate-200">"Não construímos apenas interfaces. Construímos janelas para o potencial humano aumentado pela IA."</h3>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border-2 border-cyan-500 p-0.5">
                   <img src="https://picsum.photos/seed/face/100/100" className="w-full h-full rounded-full grayscale" alt="Nova" />
                </div>
                <div>
                  <p className="font-bold text-white">Nova S.</p>
                  <p className="text-xs text-slate-500 uppercase tracking-widest">Lead AI Architect</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Floating Neural Command Center */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] w-full max-w-xl px-4">
        <motion.div 
          layout
          className="glass rounded-3xl overflow-hidden border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col"
        >
          <AnimatePresence>
            {isExpanded && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="p-6 border-b border-white/10 bg-[#020202]/80 backdrop-blur-2xl max-h-[350px] overflow-y-auto font-mono text-xs custom-scrollbar"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="text-cyan-400 flex items-center gap-2 font-bold tracking-widest">
                    <Command className="w-3 h-3" /> NEURAL_TERMINAL
                  </span>
                  <button onClick={() => setIsExpanded(false)} className="text-slate-500 hover:text-white transition-colors p-1">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-4 pb-4">
                  {logs.map((log, i) => (
                    <div key={i} className={`flex gap-3 ${log.type === 'input' ? 'text-cyan-400' : log.type === 'output' ? 'text-white/90' : 'text-slate-500 italic'}`}>
                      <span className="opacity-30 shrink-0 font-light select-none">[{log.timestamp.split(' ')[0]}]</span>
                      <div className="whitespace-pre-wrap leading-relaxed">
                        <span className="mr-2 font-bold opacity-60">
                          {log.type === 'input' ? 'USER:' : log.type === 'output' ? 'NOVA:' : 'SYS:'}
                        </span>
                        {log.content}
                      </div>
                    </div>
                  ))}
                  {isProcessing && (
                    <div className="text-cyan-400 flex items-center gap-2">
                      <div className="w-1 h-4 bg-cyan-400 animate-pulse" />
                      <span className="animate-pulse tracking-widest">PROCESSANDO_SEQUENCIA...</span>
                    </div>
                  )}
                  <div ref={logEndRef} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleTerminalSubmit} className="p-3 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all ${isProcessing ? 'bg-cyan-500 text-black' : 'bg-white/5 text-cyan-400'}`}>
              <Sparkles className={`w-5 h-5 ${isProcessing ? 'animate-spin' : ''}`} />
            </div>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onFocus={() => setIsExpanded(true)}
              placeholder="Digite 'help' para comandos ou fale comigo..."
              className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder:text-slate-500 font-medium font-mono"
            />
            <button 
              type="submit" 
              disabled={isProcessing}
              className="w-10 h-10 rounded-2xl bg-cyan-500 text-black flex items-center justify-center hover:bg-cyan-400 transition-colors shadow-[0_0_15px_rgba(34,211,238,0.3)] disabled:opacity-50"
            >
              <SendHorizontal className="w-5 h-5" />
            </button>
          </form>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#020202] py-20 px-6 pb-32">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex flex-col items-center md:items-start">
             <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-xl flex items-center justify-center font-bold text-black shadow-lg shadow-purple-500/20">
                N
              </div>
              <span className="font-bold text-2xl tracking-tight">NOVA</span>
            </div>
            <p className="text-slate-500 text-sm max-w-xs text-center md:text-left">
              Crafting digital excellence at the intersection of Luxury and Intelligence.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-12 text-sm text-slate-400">
            <div className="flex flex-col gap-4">
              <h5 className="text-white uppercase tracking-widest font-bold text-[10px] opacity-50">Navigation</h5>
              <a href="#" className="hover:text-cyan-400 transition-colors">Home</a>
              <a href="#projects" className="hover:text-cyan-400 transition-colors">Works</a>
            </div>
            <div className="flex flex-col gap-4">
              <h5 className="text-white uppercase tracking-widest font-bold text-[10px] opacity-50">Social</h5>
              <a href="#" className="hover:text-cyan-400 transition-colors">GitHub</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
