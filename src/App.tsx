import { motion } from 'framer-motion';
import { Rocket, Zap, Shield, Sparkles, ChevronRight, Github } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center glass px-8 py-4 rounded-full">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 font-bold text-xl"
          >
            <div className="p-2 bg-accent-gradient rounded-lg">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <span>Antikythera</span>
          </motion.div>
          
          <div className="flex items-center gap-8">
            <a href="#" className="text-secondary hover:text-white transition-colors">Features</a>
            <a href="#" className="text-secondary hover:text-white transition-colors">Showcase</a>
            <a href="#" className="text-secondary hover:text-white transition-colors">Docs</a>
            <button className="btn-primary">
              Get Started
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-32 px-6">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto text-center py-24 mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full glass border-glass-bright text-accent-primary text-sm font-semibold mb-6">
              v1.0 is now live
            </span>
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight">
              Build Faster with <br />
              <span className="text-gradient text-glow">Modern Intelligence</span>
            </h1>
            <p className="text-xl text-secondary max-w-2xl mx-auto mb-12">
              The ultimate boilerplate for high-performance React applications. 
              Beautifully crafted, highly performant, and ready for scale.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="btn-primary px-8 py-4 text-lg">
                Create Project
                <Rocket className="w-5 h-5" />
              </button>
              <button className="btn-glass px-8 py-4 text-lg flex items-center gap-2">
                <Github className="w-5 h-5" />
                View on GitHub
              </button>
            </div>
          </motion.div>
        </section>

        {/* Features Grid */}
        <section className="max-w-7xl mx-auto pb-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="w-6 h-6 text-yellow-400" />}
              title="Lightning Fast"
              description="Built on Vite for sub-millisecond hot reloads and optimized production builds."
              delay={0.1}
            />
            <FeatureCard 
              icon={<Shield className="w-6 h-6 text-green-400" />}
              title="Type Safe"
              description="Full TypeScript integration ensures your code is robust and easy to maintain."
              delay={0.2}
            />
            <FeatureCard 
              icon={<Sparkles className="w-6 h-6 text-purple-400" />}
              title="Premium UI"
              description="A custom design system with glassmorphism and smooth motion animations."
              delay={0.3}
            />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-glass py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:row justify-between items-center gap-8">
          <div className="flex items-center gap-2 font-bold text-xl opacity-50">
            <Rocket className="w-5 h-5" />
            <span>Antikythera</span>
          </div>
          <p className="text-muted text-sm">
            © 2026 Antikythera. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-muted hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="glass-card p-8"
    >
      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-glass">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <p className="text-secondary leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}

export default App;
