import React from 'react';

interface SplashScreenProps {
  isFading: boolean;
  onStart: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ isFading, onStart }) => {
  return (
    <div
      onClick={onStart}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center 
                 bg-gradient-to-br from-amber-100 via-amber-200 to-amber-50 
                 cursor-pointer transition-opacity duration-1000 ease-in-out
                 ${isFading ? 'opacity-0' : 'opacity-100'}`}
      aria-label="Start Application"
      role="button"
    >
      <div className="text-center text-amber-900/80 p-8 select-none">
        <h1 className="font-uncial text-5xl sm:text-7xl mb-4">
          The Mighty English Club
        </h1>
        <p className="text-lg sm:text-xl animate-pulse">
          Tap to Unfurl the Scroll
        </p>
      </div>
    </div>
  );
};
