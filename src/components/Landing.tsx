import { motion } from 'motion/react';
import { Sparkles, Rocket, Zap } from 'lucide-react';
import { Button } from './ui/button';

interface LandingProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export function Landing({ onGetStarted, onLogin }: LandingProps) {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-primary/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-accent/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Header */}
      <header className="relative z-10 p-6 flex justify-between items-center border-b border-primary/20">
        <div className="flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-primary" />
          <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            PitchCraft
          </span>
        </div>
        <Button onClick={onLogin} variant="outline" className="border-primary text-primary hover:bg-primary hover:text-black transition-all">
          Login
        </Button>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-88px)] px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-block mb-6"
          >
            <div className="bg-gradient-to-r from-primary to-accent p-1 rounded-full">
              <div className="bg-black px-6 py-2 rounded-full flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm text-primary">AI-Powered Pitch Generation</span>
              </div>
            </div>
          </motion.div>

          <h1 className="text-5xl md:text-7xl mb-6 bg-gradient-to-r from-white via-primary to-accent bg-clip-text text-transparent">
            PitchCraft – Your AI Startup Partner
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Turn your idea into a powerful startup pitch in minutes. Let AI craft your vision with elegance and precision.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={onGetStarted}
              size="lg"
              className="bg-primary text-black hover:bg-accent transition-all shadow-lg shadow-primary/50 hover:shadow-accent/50 text-lg px-8 py-6"
            >
              <Rocket className="w-5 h-5 mr-2" />
              Get Started
            </Button>
            <Button 
              onClick={onLogin}
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-black transition-all text-lg px-8 py-6"
            >
              <Zap className="w-5 h-5 mr-2" />
              Login to Dashboard
            </Button>
          </div>
        </motion.div>

        {/* Sample Outputs Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full"
        >
          {[
            { title: 'Startup Name', content: 'CloudSync', icon: Sparkles },
            { title: 'Tagline', content: 'Sync Your World, Instantly', icon: Zap },
            { title: 'AI Generated', content: 'Complete pitch deck in 60 seconds', icon: Rocket },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-card to-secondary border border-primary/20 rounded-2xl p-6 backdrop-blur-sm shadow-xl"
            >
              <item.icon className="w-8 h-8 text-primary mb-3" />
              <h3 className="text-sm text-gray-400 mb-2">{item.title}</h3>
              <p className="text-lg text-white">{item.content}</p>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
