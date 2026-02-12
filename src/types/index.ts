export type ActivityMode = 'fortune' | 'tarot';

export interface FortuneMessage {
  id: number;
  message: string;
  korean: string;
}

export interface TarotCardData {
  id: number;
  name: string;
  image: string;
  past: string;
  present: string;
  future: string;
}

export type TarotSlot = 'past' | 'present' | 'future';

export type GamePhase =
  | 'greeting'
  | 'selecting'
  | 'animating'
  | 'result';
