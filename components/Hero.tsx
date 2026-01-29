import React from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronDown, Sparkles } from 'lucide-react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/1044/1920/1080" 
          alt="Tarot Atmosphere" 
          className="w-full h-full object-cover opacity-40 grayscale mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-mystic-950/80 via-mystic-900/90 to-mystic-950"></div>
      </div>

      <div className="container mx-auto px-4 z-10 relative pt-20 pb-12 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-6"
        >
          <span className="bg-mystic-800/50 border border-mystic-600 px-4 py-1 rounded-full text-gold-400 text-sm font-semibold tracking-wider flex items-center gap-2 backdrop-blur-md">
            <Sparkles size={14} /> MAGIA . TAROT . RITUAIS
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight text-glow"
        >
          Desperte Sua <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-600">Intuição Mágica</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-mystic-100 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Domine os baralhos, aprenda as tiragens ocultas e realize trabalhos espirituais poderosos. O guia definitivo para iniciantes e praticantes.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col md:flex-row gap-4 justify-center items-center"
        >
          <Button onClick={scrollToPricing} className="min-w-[250px]">
            QUERO ACESSAR AGORA
          </Button>
          <p className="text-sm text-mystic-100/60 mt-2 md:mt-0">
            <Star size={12} className="inline text-gold-500 mr-1" fill="currentColor" />
            Oferta exclusiva por R$ 47,00
          </p>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-mystic-100/30"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};