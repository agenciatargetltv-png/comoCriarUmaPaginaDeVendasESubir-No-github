import React from 'react';
import { motion } from 'framer-motion';
import { Check, Lock, CreditCard } from 'lucide-react';
import { Button } from './Button';

export const Pricing: React.FC = () => {
  const benefits = [
    "Acesso Vitalício ao Conteúdo",
    "Guia Completo de Baralhos & Simbologia",
    "Rituais Práticos de Consagração",
    "Técnicas de Trabalhos Espirituais",
    "Bônus: E-book de Cristais para Tarot",
    "Suporte para Dúvidas"
  ];

  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-mystic-900 to-mystic-950 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 max-w-lg relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-mystic-800 border-2 border-gold-500/50 rounded-3xl p-8 md:p-12 shadow-[0_0_50px_rgba(245,158,11,0.15)] text-center"
        >
          <div className="uppercase text-gold-400 font-bold tracking-widest text-sm mb-4">Oferta Especial</div>
          <h2 className="font-serif text-4xl text-white mb-2">Acesso Completo</h2>
          <div className="flex justify-center items-end gap-2 mb-8">
            <span className="text-mystic-100/50 text-xl line-through decoration-red-500">R$ 197,00</span>
            <span className="text-5xl font-bold text-white">R$ 47<span className="text-2xl text-gold-400">,00</span></span>
          </div>

          <div className="space-y-4 mb-10 text-left bg-mystic-950/30 p-6 rounded-xl border border-mystic-700">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="bg-gold-500/20 p-1 rounded-full mt-0.5">
                  <Check size={14} className="text-gold-400" strokeWidth={3} />
                </div>
                <span className="text-mystic-100 text-sm md:text-base">{benefit}</span>
              </div>
            ))}
          </div>

          <Button fullWidth onClick={() => alert("Redirecting to checkout...")}>
            QUERO APRENDER TAROT AGORA
          </Button>

          <div className="mt-6 flex flex-col gap-2 items-center justify-center text-xs text-mystic-100/40">
            <div className="flex items-center gap-2">
              <Lock size={12} /> Pagamento 100% Seguro
            </div>
            <div className="flex gap-2">
              <CreditCard size={12} /> Acesso Imediato
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};