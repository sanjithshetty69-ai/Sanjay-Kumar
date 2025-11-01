// FIX: Implementing the ChatMessage component.
import React from 'react';
import { Message, Role } from '../types';
import { PERSONAS } from '../constants';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === Role.USER;
  const persona = message.personaName ? PERSONAS[message.personaName] : null;

  const containerClasses = isUser
    ? 'flex justify-end'
    : 'flex justify-start';

  const bubbleClasses = isUser
    ? 'bubble-user'
    : persona?.bubbleClass || 'bg-white/20 text-white rounded-r-xl rounded-t-xl';
  
  const fontClasses = isUser ? 'font-sans' : persona?.fontClass || 'font-sans';
  
  const avatar = !isUser && persona ? (
    <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center text-xl mr-3 flex-shrink-0">
        {persona.avatar}
    </div>
  ) : null;

  return (
    <div className={`my-4 ${containerClasses}`}>
        {avatar}
        <div className="flex flex-col max-w-lg">
            {!isUser && persona && (
                <span className={`text-sm text-white/70 mb-1 ml-2 ${fontClasses}`}>{persona.name}</span>
            )}
            <div className={`px-4 py-2 ${bubbleClasses}`}>
                <p className={`whitespace-pre-wrap ${fontClasses}`}>{message.content}</p>
            </div>
        </div>
    </div>
  );
};