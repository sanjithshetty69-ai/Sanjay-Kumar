// FIX: Defining enums and interfaces for the application.
export enum Role {
  USER = 'user',
  MODEL = 'model',
}

export enum PersonaName {
  AELFRIC = 'Sir Ælfric',
  CHAUCERIA = 'Lady Chauceria',
  WILLOW = 'Willow Bard',
}

export interface Persona {
  name: PersonaName;
  avatar: string;
  greeting: string;
  systemInstruction: string;
  theme: {
    background: string;
    text: string;
    primary: string;
    secondary: string;
  };
  fontClass: string;
  bubbleClass: string;
  chatBackgroundClass: string;
}

export interface Message {
  role: Role;
  content: string;
  personaName?: PersonaName;
}