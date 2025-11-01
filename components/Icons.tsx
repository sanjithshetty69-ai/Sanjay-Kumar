// FIX: Defining SVG icon components used throughout the application.
import React from 'react';

export const ShieldIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);

export const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m12 3-1.9 5.8-5.8 1.9 5.8 1.9 1.9 5.8 1.9-5.8 5.8-1.9-5.8-1.9z"></path>
    <path d="M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z"></path>
  </svg>
);

export const PhoneIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

export const SendIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <line x1="22" y1="2" x2="11" y2="13"></line>
        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
    </svg>
);

export const BackIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <polyline points="15 18 9 12 15 6"></polyline>
    </svg>
);

export const WandIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M15 4V2" />
        <path d="M15 10V8" />
        <path d="M15 16v-2" />
        <path d="M15 22v-2" />
        <path d="m19.6 6.4-.4-.4" />
        <path d="m22 12-2 0" />
        <path d="m19.6 17.6-.4.4" />
        <path d="m17 20-2 0" />
        <path d="m12 22-2 0" />
        <path d="m4.4 17.6.4.4" />
        <path d="M2 12l2 0" />
        <path d="m4.4 6.4.4-.4" />
        <path d="M7 4l2 0" />
        <path d="m10.5 13.5-5-5" />
        <path d="m13.5 10.5 5 5" />
    </svg>
);

export const RuneIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 22V2" />
    <path d="m12 12-4-4" />
    <path d="m12 12 4-4" />
    <path d="M4 22V14" />
    <path d="M20 22V14" />
  </svg>
);

export const FeatherQuillIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M20.66 10.66c.96-.96.96-2.51 0-3.47-.96-.96-2.51-.96-3.47 0l-3.32 3.32-1.3-1.3a.5.5 0 0 0-.7 0l-1.42 1.42a.5.5 0 0 0 0 .7l1.3 1.3-3.32 3.32c-.96.96-.96 2.51 0 3.47.96.96 2.51.96 3.47 0l10.13-10.13Z"/>
        <path d="m13.34 7.34 4.32-4.32"/>
        <path d="m5 19 6-6"/>
    </svg>
);

export const FloralVineIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 22c-5.523 0-10-4.477-10-10S6.477 2 12 2"/>
    <path d="M13 2.05c.329.03.655.08.975.15.228.05.45.11.666.18.21.07.414.15.612.23.2.08.39.17.576.26.178.09.35.19.516.29.16.1.314.2.46.3.14.1.275.2.404.3.12.1.233.2.338.3.1.1.19.2.275.3.08.1.15.2.21.3.05.1.09.2.12.3"/>
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2"/>
    <path d="M11 21.95c-.329-.03-.655-.08-.975-.15-.228-.05-.45-.11-.666-.18-.21-.07-.414-.15-.612-.23-.2-.08-.39-.17-.576-.26-.178-.09-.35-.19-.516-.29-.16-.1-.314-.2-.46-.3-.14-.1-.275-.2-.404-.3-.12-.1-.233-.2-.338-.3-.1-.1-.19-.2-.275-.3-.08-.1-.15-.2-.21-.3-.05-.1-.09-.2-.12-.3"/>
  </svg>
);

export const CoolEmojiIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <path d="M9 9h.01" />
    <path d="M15 9h.01" />
  </svg>
);

export const FireEmojiIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 22c-2.5-2.2-4.5-5-4.5-8.5C7.5 7.8 12 2 12 2s4.5 5.8 4.5 11.5c0 3.5-2 6.3-4.5 8.5Z" />
    <path d="M15.5 13.5c1-1.3 1.5-3.5 0-5.5" />
  </svg>
);

export const GraffitiVibeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M8 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h2" />
    <path d="M16 3h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-2" />
    <path d="M12 3v18" />
  </svg>
);