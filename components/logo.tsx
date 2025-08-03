import * as React from "react"

export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 128 128"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <defs>
      <linearGradient id="flame-gradient" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#FDB813" />
        <stop offset="100%" stopColor="#F87A1D" />
      </linearGradient>
      <linearGradient id="mic-gradient" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#6C2BD9" />
        <stop offset="100%" stopColor="#5521B5" />
      </linearGradient>
    </defs>

    {/* Flames */}
    <path
      d="M64 0 C 50 20, 40 30, 40 45 C 40 60, 50 70, 64 80 C 78 70, 88 60, 88 45 C 88 30, 78 20, 64 0 Z"
      fill="url(#flame-gradient)"
    />
    <path
      d="M64 10 C 55 25, 50 35, 50 48 C 50 60, 58 68, 64 75 C 70 68, 78 60, 78 48 C 78 35, 73 25, 64 10 Z"
      fill="#F87A1D"
      opacity="0.5"
    />

    {/* Mic Body */}
    <rect x="44" y="50" width="40" height="55" rx="20" fill="url(#mic-gradient)" />

    {/* Mic Grill */}
    <path d="M54 62 H 74" stroke="#D1C4E9" strokeWidth="3" strokeLinecap="round" />
    <path d="M52 72 H 76" stroke="#D1C4E9" strokeWidth="3" strokeLinecap="round" />
    <path d="M54 82 H 74" stroke="#D1C4E9" strokeWidth="3" strokeLinecap="round" />

    {/* Mic Stand */}
    <rect x="60" y="105" width="8" height="15" fill="#B39DDB" />
    <rect x="48" y="120" width="32" height="8" rx="4" fill="#B39DDB" />

    {/* Mic Smile */}
    <path d="M56 90 Q 64 100, 72 90" stroke="#FFD180" strokeWidth="3" fill="none" strokeLinecap="round" />

    {/* Eyes */}
    <circle cx="58" cy="70" r="3" fill="white" />
    <circle cx="70" cy="70" r="3" fill="white" />

     {/* Yellow Dots */}
    <circle cx="44" cy="58" r="4" fill="#FDB813" />
    <circle cx="84" cy="58" r="4" fill="#FDB813" />
  </svg>
)
