// FIX: Implementing Gemini API service functions according to coding guidelines.
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { Persona, Message, Role, PersonaName } from '../types';

// FIX: Initialize the GoogleGenAI client according to the coding guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const formatHistoryForApi = (history: Message[]) => {
  // The Gemini API requires history to alternate between user and model.
  // We skip the very first message which is a greeting from the model.
  return history.slice(1).map(msg => ({
    role: msg.role,
    parts: [{ text: msg.content }],
  }));
};

export const getPersonaResponse = async (persona: Persona, history: Message[], newMessage:string): Promise<string> => {
  // FIX: Using ai.chats.create for conversational context.
  const chat: Chat = ai.chats.create({
    // FIX: Using a recommended model.
    model: 'gemini-2.5-flash',
    history: formatHistoryForApi(history),
    config: {
      systemInstruction: persona.systemInstruction,
    },
  });

  const response: GenerateContentResponse = await chat.sendMessage({ message: newMessage });
  // FIX: Accessing the text response directly from the `text` property.
  return response.text;
};


export const getExpoConversation = async (): Promise<{ persona: PersonaName; line: string }[]> => {
  // This is a hardcoded conversation for the "Expo Mode"
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        { persona: PersonaName.AELFRIC, line: "Hwæt! I propose a challenge of words, a battle of wits for this fine gathering." },
        { persona: PersonaName.CHAUCERIA, line: "Forsooth, a splendid notion! I shall gladly join this fray of poesy and prose." },
        { persona: PersonaName.WILLOW, line: "OMG, a rap battle? Bet. I'm so down. It's giving main character energy." },
        { persona: PersonaName.AELFRIC, line: "I speak of honor, of dragon-fire and the whale-road's grey expanse. What know you of such things, young Willow?" },
        { persona: PersonaName.WILLOW, line: "LOL, okay boomer. That's like, epic fantasy lore. I've seen the GoT box set. No cap." },
        { persona: PersonaName.CHAUCERIA, line: "Prithee, gentle friends, let us not be hasty. Words may be swords, yet they can also be bridges. Let us find a common tale to weave." },
        { persona: PersonaName.AELFRIC, line: "A worthy thought, Lady. The heart of a story is its truth, which stands against the tides of time." },
        { persona: PersonaName.WILLOW, line: "True that. The vibe is eternal, even if the slang changes. It's all just... content, y'know?" },
        { persona: PersonaName.CHAUCERIA, line: "Mayhap 'content' is our modern pilgrimage, and this chat our Canterbury. A tale for the ages, indeed!" },
      ]);
    }, 500);
  });
};
