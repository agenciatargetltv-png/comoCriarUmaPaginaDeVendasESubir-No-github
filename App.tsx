import React from 'react';
import { Hero } from './components/Hero';
import { Agitation } from './components/Agitation';
import { Features } from './components/Features';
import { Pricing } from './components/Pricing';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="antialiased text-mystic-100 bg-mystic-950 selection:bg-gold-500/30 selection:text-white">
      <Hero />
      <Agitation />
      <Features />
      {/* Visual Break with Image */}
      <div className="w-full h-64 md:h-80 overflow-hidden relative">
        <div className="absolute inset-0 bg-mystic-600/40 mix-blend-color z-10"></div>
        <img 
          src="https://picsum.photos/id/1028/1920/600" 
          alt="Tarot Spread" 
          className="w-full h-full object-cover grayscale opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-mystic-950 to-transparent z-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-mystic-900 to-transparent z-20"></div>
      </div>
      <Pricing />
      <Footer />
    </div>
  );
};

export default App;