import React from 'react';
import { Persona } from '../types';
import { ShieldIcon, SparklesIcon, PhoneIcon } from './Icons';

interface PersonaSelectorProps {
  personas: Persona[];
  onSelectPersona: (persona: Persona) => void;
}

export const PersonaSelector: React.FC<PersonaSelectorProps> = ({
  personas,
  onSelectPersona,
}) => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-4 bg-parchment-beige overflow-hidden">
      <div 
        className="absolute inset-0 w-1/2 bg-slate-900"
        style={{ clipPath: 'polygon(0 0, 100% 0, 75% 100%, 0% 100%)' }}
      ></div>
      <div className="relative z-10 text-center select-none max-w-5xl mx-auto">
        <h1 className="font-uncial text-5xl md:text-7xl text-royal-maroon mb-2 drop-shadow-lg">
          The Mighty English Club
        </h1>
        <p className="text-xl text-charcoal-ink/70 mb-12">“Travel through time with words.”</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sir Ælfric */}
          <button
            onClick={() => onSelectPersona(personas[0])}
            className="group flex flex-col items-center p-6 bg-royal-maroon text-gold-dust rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-gold-dust/50 hover:border-gold-dust"
          >
            <div className="flex items-center gap-4 mb-3">
              <ShieldIcon className="w-8 h-8 transition-transform group-hover:scale-110" />
              <span className="text-4xl">{personas[0].avatar}</span>
            </div>
            <h3 className="font-sans text-lg font-semibold text-white">Talk to Sir Ælfric</h3>
          </button>

          {/* Lady Chauceria */}
          <button
            onClick={() => onSelectPersona(personas[1])}
            className="group flex flex-col items-center p-6 bg-purple-200 text-purple-900 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-lavender-mist/50 hover:border-lavender-mist"
          >
            <div className="flex items-center gap-4 mb-3">
              <span className="text-4xl">{personas[1].avatar}</span>
              <SparklesIcon className="w-8 h-8 text-lavender-mist transition-transform group-hover:rotate-12"/>
            </div>
            <h3 className="font-sans text-lg font-semibold text-charcoal-ink">Summon Lady Chauceria</h3>
          </button>

          {/* Willow Bard */}
          <button
            onClick={() => onSelectPersona(personas[2])}
            className="group flex flex-col items-center p-6 bg-charcoal-ink text-neon-cyan rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-neon-cyan/50 hover:border-neon-cyan"
          >
            <div className="flex items-center gap-4 mb-3">
                <PhoneIcon className="w-8 h-8 transition-transform group-hover:-rotate-6" />
                <span className="text-4xl">{personas[2].avatar}</span>
            </div>
            <h3 className="font-sans text-lg font-semibold text-white">Chat with Willow Bard 😎</h3>
          </button>
        </div>
      </div>
    </div>
  );
};