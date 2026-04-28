"use client";

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Wallet, Shield, Zap, ArrowRight, Globe, BarChart3, 
  Lock, Repeat, Layers, Cpu, Code, ChevronRight,
  Twitter, Github, Send, Star, ExternalLink, Activity,
  CheckCircle2, Terminal, Radio
} from 'lucide-react';

// --- Animation Variants ---
const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export default function Web3LandingExtended() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-50 selection:bg-indigo-500/30 overflow-x-hidden">
      {/* 1. DYNAMIC BACKGROUND LAYER */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 pointer-events-none" />
      </div>

      {/* 2. NAVIGATION */}
      <nav className="sticky top-0 z-[100] border-b border-white/5 bg-[#020617]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="h-9 w-9 bg-gradient-to-tr from-indigo-500 to-emerald-400 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
              <Layers size={20} className="text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">NEONEX</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            {['Markets', 'Governance', 'Security', 'Roadmap'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors">{item}</a>
            ))}
          </div>
          <button className="relative group px-6 py-2 bg-white text-black rounded-full text-sm font-bold overflow-hidden transition-all">
            <span className="relative z-10">Connect Wallet</span>
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-200 to-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </div>
      </nav>

      {/* 3. HERO SECTION */}
      <motion.section 
        style={{ opacity }}
        className="relative z-10 pt-32 pb-20 px-6 text-center max-w-5xl mx-auto"
      >
        <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
          <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-slate-300 text-xs font-medium mb-8">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Mainnet v2.0 is now live
          </motion.div>
          <motion.h1 variants={fadeIn} className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">
            THE LIQUIDITY <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400">
              LAYER OF WEB3.
            </span>
          </motion.h1>
          <motion.p variants={fadeIn} className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Neonex is a decentralized liquidity protocol that empowers developers and 
            institutions to swap, earn, and build on a hyper-secure foundation.
          </motion.p>
          <motion.div variants={fadeIn} className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-4 bg-indigo-600 rounded-2xl font-bold hover:scale-105 transition-transform flex items-center gap-2">
              Get Started <ChevronRight size={18} />
            </button>
            <button className="px-8 py-4 bg-slate-800/40 border border-white/10 rounded-2xl font-bold hover:bg-slate-800 transition-colors">
              Documentation
            </button>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* 4. MARQUEE / LOGO CLOUD */}
      <section className="relative z-10 py-12 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-500 mb-8">Trusted by industry leaders</p>
          <div className="flex flex-wrap justify-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all items-center">
             {['Binance', 'Coinbase', 'Polygon', 'Aave', 'Curve'].map((name) => (
               <div key={name} className="flex items-center gap-2 font-bold text-xl text-white">{name}</div>
             ))}
          </div>
        </div>
      </section>

      {/* 5. BENTO GRID FEATURES */}
      <section id="security" className="relative z-10 max-w-7xl mx-auto px-6 py-32">
        <div className="mb-16">
          <h2 className="text-4xl font-bold mb-4">Built for Scale.</h2>
          <p className="text-slate-400">Everything you need to dominate the on-chain economy.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <motion.div 
            whileInView="visible" initial="hidden" variants={fadeIn}
            className="md:col-span-8 group relative overflow-hidden p-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent min-h-[400px]"
          >
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="h-12 w-12 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-6">
                  <Shield className="text-indigo-400" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Institutional Security</h3>
                <p className="text-slate-400 max-w-md leading-relaxed">
                  Our multi-sig architecture and automated circuit breakers ensure your funds remain safe even in extreme market volatility.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 mt-8">
                <div className="px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">Audited by Trail of Bits</div>
                <div className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm">$2B+ TVL Secured</div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent opacity-50" />
          </motion.div>

          <motion.div 
            whileInView="visible" initial="hidden" variants={fadeIn}
            className="md:col-span-4 p-8 rounded-3xl border border-white/10 bg-white/5 flex flex-col justify-center items-center text-center group hover:border-purple-500/50 transition-colors"
          >
            <div className="h-12 w-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-6">
              <Zap className="text-purple-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">0.01s Latency</h3>
            <p className="text-sm text-slate-400">Proprietary RPC nodes for ultra-fast execution.</p>
          </motion.div>

          <motion.div 
            whileInView="visible" initial="hidden" variants={fadeIn}
            className="md:col-span-4 p-8 rounded-3xl border border-white/10 bg-white/5"
          >
            <div className="h-12 w-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-6">
              <Globe className="text-blue-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">Omni-Chain</h3>
            <p className="text-sm text-slate-400">Trade natively across 12+ chains with one click.</p>
          </motion.div>

          <motion.div 
            whileInView="visible" initial="hidden" variants={fadeIn}
            className="md:col-span-8 p-8 rounded-3xl border border-white/10 bg-gradient-to-tr from-emerald-500/5 to-transparent flex items-center justify-between"
          >
            <div className="max-w-xs">
              <h3 className="text-2xl font-bold mb-4">Developer SDK</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Integrate swap and yield functionality into your app with 3 lines of code.
              </p>
            </div>
            <div className="hidden sm:block p-4 bg-black/40 rounded-xl border border-white/10 font-mono text-[10px] text-indigo-300">
               {`const swap = await Neonex.swap({`} <br />
               &nbsp;&nbsp;{`from: 'ETH',`} <br />
               &nbsp;&nbsp;{`to: 'USDC',`} <br />
               &nbsp;&nbsp;{`amount: 1.0`} <br />
               {`});`}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. ECOSYSTEM DATA / ROADMAP (NEW) */}
      <section id="roadmap" className="relative z-10 py-32 bg-indigo-600/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black mb-6 italic">PROTOCOL EVOLUTION</h2>
            <div className="h-1 w-24 bg-indigo-600 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <RoadmapCard 
              phase="PHASE 01" 
              title="Liquidity Genesis" 
              status="Completed" 
              items={['DEX Aggregator Launch', 'Cross-chain Bridge v1', 'Community Airdrop']} 
            />
            <RoadmapCard 
              phase="PHASE 02" 
              title="The Multi-Chain Era" 
              status="In Progress" 
              active
              items={['Layer 2 Rollups Integration', 'Mobile App Beta', 'Neonex Governance DAO']} 
            />
            <RoadmapCard 
              phase="PHASE 03" 
              title="Universal Banking" 
              status="Upcoming" 
              items={['Fiat On-Ramp Solutions', 'Institutional API Grid', 'AI Yield Optimizer']} 
            />
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS (NEW) */}
      <section className="relative z-10 py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
           <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
              <div className="max-w-xl">
                <h2 className="text-4xl font-bold mb-4 underline decoration-indigo-500/50 underline-offset-8">Loved by the Community</h2>
                <p className="text-slate-400">Neonex powers over 40% of decentralized volume on Layer 2 networks.</p>
              </div>
              <div className="flex gap-2">
                <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-mono text-indigo-400 italic">"The gold standard."</div>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <TestimonialCard 
                name="Alex Rivera" 
                role="CTO at DefiPulse" 
                content="Switching our liquidity provider to Neonex reduced our gas costs by 60%. The SDK is incredibly intuitive."
              />
              <TestimonialCard 
                name="Sarah Chen" 
                role="Founder, Ether Ventures" 
                content="The most reliable cross-chain protocol we've ever used. Security isn't an afterthought here; it's the foundation."
              />
              <TestimonialCard 
                name="Marcus Thorne" 
                role="Head of Trading, QuantBlock" 
                content="Deep liquidity and zero slippage. Neonex is where institutional capital meets the speed of Web3."
              />
           </div>
        </div>
      </section>

      {/* 8. GLOBAL NETWORK (NEW) */}
      <section className="relative z-10 py-32 border-t border-white/5 bg-gradient-to-b from-transparent to-indigo-900/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex p-3 rounded-2xl bg-indigo-500/10 text-indigo-400 mb-6">
            <Radio className="animate-pulse" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-8">Join the Global Mesh.</h2>
          <p className="text-slate-400 text-lg mb-10">
            Available in 140+ countries. Processing $2.4B in daily volume across a network of 12,000+ independent nodes.
          </p>
          <div className="relative group cursor-pointer inline-block">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <button className="relative px-10 py-5 bg-black rounded-2xl font-bold leading-none flex items-center divide-x divide-slate-600">
              <span className="flex items-center gap-2 pr-6 text-slate-100">Become a Node</span>
              <span className="pl-6 text-indigo-400 group-hover:text-indigo-100 transition duration-200">Get Started &rarr;</span>
            </button>
          </div>
        </div>
      </section>

      {/* 9. STATS COUNTER */}
      <section className="relative z-10 py-32 bg-white/[0.01] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { label: 'Total Volume', value: '$42.8B' },
            { label: 'Active Users', value: '1.2M+' },
            { label: 'Integrations', value: '450+' },
            { label: 'Uptime', value: '99.99%' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-4xl md:text-5xl font-black mb-2 text-white">{stat.value}</div>
              <div className="text-slate-500 text-xs font-bold tracking-[0.2em] uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. CTA & FOOTER */}
      <footer className="relative z-10 pt-32 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-24">
            <div className="max-w-sm">
              <div className="flex items-center gap-2 font-bold text-2xl mb-6">
                <Layers size={28} className="text-indigo-500" />
                <span className="text-white">NEONEX</span>
              </div>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Building the infrastructure for a more open and decentralized financial future. Available on Mobile, Web, and Terminal.
              </p>
              <div className="flex gap-4">
                <SocialIcon icon={<Twitter size={20} />} />
                <SocialIcon icon={<Github size={20} />} />
                <SocialIcon icon={<Send size={20} />} />
              </div>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-16">
              <FooterGroup title="Product" links={['Swap', 'Earn', 'Bridge', 'Governance', 'Staking']} />
              <FooterGroup title="Resources" links={['Docs', 'API', 'Brand Kit', 'Network Status', 'Press']} />
              <FooterGroup title="Company" links={['About', 'Careers', 'Privacy', 'Security', 'Contact']} />
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>© 2026 Neonex Protocol. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Bug Bounty</a>
              <a href="#" className="hover:text-white transition-colors">System Status</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- Subcomponents ---

function RoadmapCard({ phase, title, status, items, active = false }: { phase: string, title: string, status: string, items: string[], active?: boolean }) {
  return (
    <div className={`p-8 rounded-3xl border transition-all duration-500 ${active ? 'border-indigo-500 bg-indigo-500/5 shadow-[0_0_30px_rgba(79,70,229,0.1)]' : 'border-white/10 bg-white/5'}`}>
      <div className="flex items-center justify-between mb-6">
        <span className={`text-xs font-bold px-2 py-1 rounded ${active ? 'bg-indigo-500 text-white' : 'bg-white/10 text-slate-400'}`}>{phase}</span>
        <span className={`text-[10px] font-bold uppercase tracking-tighter ${active ? 'text-indigo-400' : 'text-slate-500'}`}>{status}</span>
      </div>
      <h3 className="text-xl font-bold mb-4 text-white">{title}</h3>
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2 text-sm text-slate-400">
            <CheckCircle2 size={14} className={active ? "text-indigo-500" : "text-slate-600"} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function TestimonialCard({ name, role, content }: { name: string, role: string, content: string }) {
  return (
    <div className="p-8 rounded-3xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-all">
      <div className="flex gap-1 mb-4 text-indigo-500">
        {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
      </div>
      <p className="text-slate-300 mb-6 italic">"{content}"</p>
      <div>
        <div className="text-white font-bold text-sm">{name}</div>
        <div className="text-slate-500 text-xs">{role}</div>
      </div>
    </div>
  );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <a href="#" className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 transition-all bg-white/5">
      {icon}
    </a>
  );
}

function FooterGroup({ title, links }: { title: string, links: string[] }) {
  return (
    <div>
      <h4 className="text-white font-bold mb-6">{title}</h4>
      <ul className="space-y-4">
        {links.map((link) => (
          <li key={link}>
            <a href="#" className="text-slate-400 text-sm hover:text-white transition-colors">{link}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}