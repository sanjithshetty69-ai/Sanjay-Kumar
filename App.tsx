
import React, { useState, useEffect, useCallback } from 'react';
import { Persona, Message, Role, PersonaName } from './types';
import { PERSONAS } from './constants';
import { getPersonaResponse, getExpoConversation } from './services/geminiService';
import { ChatWindow } from './components/ChatWindow';
import { PersonaSelector } from './components/PersonaSelector';

const App: React.FC = () => {
  const [selectedPersona, setSelectedPersona] = useState<Persona | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isExpoMode, setIsExpoMode] = useState(false);

  const handleSelectPersona = (persona: Persona) => {
    setSelectedPersona(persona);
    setMessages([{ role: Role.MODEL, content: persona.greeting, personaName: persona.name }]);
    setIsExpoMode(false);
  };
  
  const handleGoBack = () => {
    setSelectedPersona(null);
    setMessages([]);
    setIsExpoMode(false);
  };

  const handleSendMessage = async (input: string) => {
    if (input.toLowerCase() === 'expo mode') {
        toggleExpoMode();
        return;
    }

    const userMessage: Message = { role: Role.USER, content: input };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      if (selectedPersona) {
        const response = await getPersonaResponse(selectedPersona, messages, input);
        const modelMessage: Message = { role: Role.MODEL, content: response, personaName: selectedPersona.name };
        setMessages(prev => [...prev, modelMessage]);
      }
    } catch (error) {
      console.error("Failed to get response:", error);
      const errorMessage: Message = { role: Role.MODEL, content: "My apologies, I seem to have lost my train of thought. Could you repeat that?", personaName: selectedPersona?.name };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const runExpoConversation = useCallback(async () => {
    setIsLoading(true);
    const expoMessages = await getExpoConversation();
    
    // Ensure a persona is selected for the ChatWindow header
    const currentPersona = selectedPersona || Object.values(PERSONAS)[0];
    if (!selectedPersona) {
      setSelectedPersona(currentPersona);
    }

    setIsLoading(false);
    
    const initialMessages: Message[] = [{ role: Role.MODEL, content: "Entering Exhibition Mode. Behold, a scholarly debate!", personaName: currentPersona.name }];
    setMessages(initialMessages);
    await new Promise(r => setTimeout(r, 1500));


    for (const msg of expoMessages) {
        const personaKey = Object.values(PersonaName).find(name => name === msg.persona);
        const persona = personaKey ? PERSONAS[personaKey] : null;

        const newMessage: Message = {
            role: Role.MODEL,
            content: msg.line,
            personaName: persona?.name
        };
        setMessages(prev => [...prev, newMessage]);
        await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 1000));
    }
  }, [selectedPersona]);

  const toggleExpoMode = () => {
    const newExpoModeState = !isExpoMode;
    setIsExpoMode(newExpoModeState);

    if (newExpoModeState) {
        runExpoConversation();
    } else {
        if (selectedPersona) {
            handleSelectPersona(selectedPersona);
        } else {
            handleGoBack();
        }
    }
  };
  
  const personasArray = Object.values(PERSONAS);

  return (
    <main className="font-sans h-screen w-screen bg-slate-900 text-white p-4 flex items-center justify-center">
        {!selectedPersona ? (
            <PersonaSelector personas={personasArray} onSelectPersona={handleSelectPersona} />
        ) : (
            <ChatWindow
                persona={selectedPersona}
                personas={PERSONAS}
                messages={messages}
                onSendMessage={handleSendMessage}
                isLoading={isLoading}
                onGoBack={handleGoBack}
                onExpoMode={toggleExpoMode}
                isExpoMode={isExpoMode}
            />
        )}
    </main>
  );
};

export default App;
