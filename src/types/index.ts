export interface Cell {
  row: number;
  col: number;
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  neighborCount: number; // 0-8
  triggeredMine?: boolean; // เอาไว้ไฮไลต์สีแดงช่องที่ระเบิด
  wrongFlag?: boolean;     // เอาไว้กากบาท ❌ บนธงที่ปักผิดตอนแพ้
}

export type GameStatus = 'idle' | 'playing' | 'won' | 'lost';

export interface GameConfig {
  rows: number;
  cols: number;
  mines: number;
  label: string;
}

export interface BestTime {
  difficulty: string;
  seconds: number;
  date: string;
}

export const DIFFICULTIES: GameConfig[] = [
  { label: 'Beginner', rows: 9, cols: 9, mines: 10 },
  { label: 'Intermediate', rows: 16, cols: 16, mines: 40 },
  { label: 'Expert', rows: 16, cols: 30, mines: 99 },
];
