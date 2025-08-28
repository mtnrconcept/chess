export interface ChessVariant {
  id: string;
  name: string;
  description: string;
  prompt: string;
  rules: GameRule[];
  tags: string[];
  difficulty: 'Facile' | 'Moyen' | 'Difficile' | 'Expert';
  popularity: number;
  createdAt: Date;
  createdBy: string;
}

export interface GameRule {
  id: string;
  type: 'movement' | 'special' | 'win-condition' | 'piece-behavior' | 'board-effect';
  name: string;
  description: string;
  code: string;
  parameters?: Record<string, any>;
}

export interface GameSession {
  id: string;
  variantId: string;
  players: Player[];
  status: 'waiting' | 'in-progress' | 'completed';
  currentPlayer: number;
  board: ChessBoard;
  moves: Move[];
  createdAt: Date;
}

export interface Player {
  id: string;
  name: string;
  color: 'white' | 'black';
  isConnected: boolean;
}

export interface ChessBoard {
  squares: (ChessPiece | null)[][];
  specialEffects: SpecialEffect[];
}

export interface ChessPiece {
  type: 'king' | 'queen' | 'rook' | 'bishop' | 'knight' | 'pawn';
  color: 'white' | 'black';
  position: [number, number];
  specialProperties?: Record<string, any>;
}

export interface Move {
  from: [number, number];
  to: [number, number];
  piece: ChessPiece;
  captured?: ChessPiece;
  specialAction?: string;
  timestamp: Date;
}

export interface SpecialEffect {
  id: string;
  type: string;
  position: [number, number];
  duration?: number;
  parameters: Record<string, any>;
}

export type AppMode = 'home' | 'create' | 'lobby' | 'game';