import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-mystic-950 py-12 border-t border-mystic-800 text-center">
      <div className="container mx-auto px-4">
        <h3 className="font-serif text-2xl font-bold text-white mb-6">ARCANA</h3>
        <p className="text-mystic-100/50 max-w-md mx-auto mb-8 text-sm">
          O conhecimento oculto agora acessível. Transforme sua vida e a de outras pessoas através da sabedoria do Tarot.
        </p>
        <div className="text-xs text-mystic-100/30">
          <p>&copy; {new Date().getFullYear()} Arcana Tarot. Todos os direitos reservados.</p>
          <div className="flex justify-center gap-4 mt-4">
            <a href="#" className="hover:text-gold-400 transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-gold-400 transition-colors">Política de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
};