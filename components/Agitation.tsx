import React from 'react';
import { motion } from 'framer-motion';

export const Agitation: React.FC = () => {
  return (
    <section className="py-24 bg-mystic-950">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-mystic-900 to-mystic-800 p-8 md:p-12 rounded-3xl border border-mystic-600/20 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl"></div>
          
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-8 leading-snug">
            Você sente que existe <span className="text-gold-400 italic">algo a mais</span>, mas não sabe por onde começar?
          </h2>
          
          <div className="space-y-6 text-lg text-mystic-100/90">
            <p>
              Muitos compram o primeiro baralho e se sentem bloqueados. As imagens parecem confusas, os significados dos livros são contraditórios e a intuição parece falhar na hora "H".
            </p>
            <p>
              Talvez você até já faça leituras, mas sente que falta profundidade. Falta aquele toque de <strong>magia real</strong> que transforma uma simples tiragem em uma ferramenta de mudança de destino.
            </p>
            <p className="font-semibold text-white border-l-4 border-gold-500 pl-4 py-2 bg-mystic-950/30">
              O "Arcana" não é apenas um curso. É uma iniciação. É o mapa que une a teoria dos baralhos com a prática da magia ritualística.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};