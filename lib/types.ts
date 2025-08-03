export type RoastStyle = 'Savage' | 'Sarcastic' | 'Friendly Fire' | 'Spicy' | 'Dark';

export interface Roast {
  id: string;
  name: string;
  roast: string;
  style: RoastStyle;
  date: string;
  language: string;
  emoji: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface RoastOfTheDay {
    roast: string;
    emoji: string;
}
