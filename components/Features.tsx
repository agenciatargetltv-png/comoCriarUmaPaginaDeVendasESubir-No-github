import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Eye, Wand2, Flame } from 'lucide-react';
import { Feature } from '../types';

const features: Feature[] = [
  {
    title: "O Universo dos Baralhos",
    description: "Rider-Waite, Marselha, Thoth e Oráculos. Entenda as diferenças, simbologias e qual baralho escolhe você.",
    icon: Layers
  },
  {
    title: "Tipos de Tarot",
    description: "Da leitura terapêutica à divinatória. Aprenda mandalas ciganas, cruz celta e métodos para amor e carreira.",
    icon: Eye
  },
  {
    title: "Fazendo Magia",
    description: "Não é apenas ler cartas. Aprenda a consagrar seu deck, usar cristais e criar um ambiente ritualístico de poder.",
    icon: Wand2
  },
  {
    title: "Trabalhos Espirituais",
    description: "Técnicas seguras para manifestação, limpeza energética e abertura de caminhos utilizando a egrégora do Tarot.",
    icon: Flame
  }
];

export const Features: React.FC = () => {
  return (
    <section className="py-20 bg-mystic-900 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-4">O Que Você Vai Dominar</h2>
          <div className="h-1 w-24 bg-gold-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-mystic-800/40 border border-mystic-600/30 p-8 rounded-2xl hover:bg-mystic-800/60 transition-all duration-300 group"
            >
              <div className="bg-mystic-950 w-16 h-16 rounded-full flex items-center justify-center mb-6 border border-gold-500/20 group-hover:border-gold-500 transition-colors shadow-lg">
                <feature.icon className="text-gold-400 w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-mystic-100 leading-relaxed opacity-80">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};