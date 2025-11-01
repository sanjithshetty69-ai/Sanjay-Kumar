// FIX: Implementing the ChatWindow component.
import React, { useRef, useEffect } from 'react';
import { Message, Persona, PersonaName } from '../types';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { BackIcon, WandIcon, RuneIcon, FeatherQuillIcon, FloralVineIcon, CoolEmojiIcon, FireEmojiIcon, GraffitiVibeIcon } from './Icons';

interface ChatWindowProps {
  persona: Persona;
  personas: Record<PersonaName, Persona>;
  messages: Message[];
  onSendMessage: (input: string) => void;
  isLoading: boolean;
  onGoBack: () => void;
  onExpoMode: () => void;
  isExpoMode: boolean;
}

const DecorativeElements: React.FC<{ persona: Persona }> = ({ persona }) => {
  if (persona.name === PersonaName.AELFRIC) {
    return (
      <>
        <RuneIcon className="absolute top-4 left-4 w-16 h-16 text-gold-dust/20 opacity-50" />
        <RuneIcon className="absolute bottom-16 right-8 w-12 h-12 text-gold-dust/10 opacity-50 transform rotate-12" />
      </>
    );
  }
  if (persona.name === PersonaName.CHAUCERIA) {
    return (
      <>
        <FloralVineIcon className="absolute -top-4 -left-8 w-32 h-32 text-purple-300/50" />
        <FeatherQuillIcon className="absolute bottom-24 right-4 w-20 h-20 text-purple-300/30 transform -rotate-45" />
      </>
    );
  }
  if (persona.name === PersonaName.WILLOW) {
    return (
      <>
        <CoolEmojiIcon className="absolute top-1/4 left-5 w-8 h-8 text-neon-cyan/20" />
        <FireEmojiIcon className="absolute bottom-1/3 right-5 w-10 h-10 text-pink-500/20" />
        <GraffitiVibeIcon className="absolute top-10 right-8 w-12 h-12 text-purple-500/20 transform rotate-12" />
      </>
    );
  }
  return null;
};

export const ChatWindow: React.FC<ChatWindowProps> = ({
  persona,
  messages,
  onSendMessage,
  isLoading,
  onGoBack,
  onExpoMode,
  isExpoMode
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const currentTheme = persona.theme;
  const chatBackgroundClass = persona.chatBackgroundClass;

  return (
    <div className={`flex flex-col h-full max-h-screen w-full max-w-3xl mx-auto rounded-lg shadow-2xl ${currentTheme.background} ${currentTheme.text} overflow-hidden`}>
      <header className={`flex items-center p-4 ${currentTheme.primary} ${currentTheme.secondary} shadow-md z-20`}>
        <button onClick={onGoBack} className="mr-4 p-2 rounded-full hover:bg-black/20 transition-colors">
          <BackIcon className="w-6 h-6" />
        </button>
        <div className="flex items-center">
          <span className="text-3xl mr-3">{persona.avatar}</span>
          <h2 className={`text-xl font-bold ${persona.fontClass}`}>{persona.name}</h2>
        </div>
        <button onClick={onExpoMode} className={`ml-auto p-2 rounded-full hover:bg-black/20 transition-colors ${isExpoMode ? 'animate-pulse' : ''}`} title="Toggle Expo Mode">
            <WandIcon className="w-6 h-6" />
        </button>
      </header>

      <div className={`flex-1 p-4 overflow-y-auto relative ${chatBackgroundClass}`}>
        <DecorativeElements persona={persona} />
        <div className="flex flex-col relative z-10">
          {messages.map((msg, index) => (
            <ChatMessage key={index} message={msg} />
          ))}
          {isLoading && (
            <div className="flex justify-start my-4">
              <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center text-xl mr-3 flex-shrink-0">
                  {persona.avatar}
              </div>
              <div className="px-4 py-3 bg-white/20 text-white rounded-r-xl rounded-t-xl flex items-center">
                <span className="animate-pulse">...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <footer className="p-4 border-t border-white/20 z-20">
        <ChatInput onSendMessage={onSendMessage} isLoading={isLoading || isExpoMode} />
      </footer>
    </div>
  );
};