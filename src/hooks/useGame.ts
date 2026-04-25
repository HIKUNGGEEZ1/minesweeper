import { useState, useCallback, useEffect, useRef } from 'react';
import { Cell, GameConfig, GameStatus } from '../types';
import { placeMines } from '../utils/mineplacer';
import { revealEmptyCells } from '../utils/solver';

export function useGame(config: GameConfig) {
  const [board, setBoard] = useState<Cell[][]>([]);
  const [status, setStatus] = useState<GameStatus>('idle');
  const [minesLeft, setMinesLeft] = useState(config.mines);
  
  const revealIntervalRef = useRef<number | null>(null);

  const initGame = useCallback((newConfig?: GameConfig) => {
    if (revealIntervalRef.current) {
      clearInterval(revealIntervalRef.current);
      revealIntervalRef.current = null;
    }
    
    const cfg = newConfig || config;
    const initialBoard: Cell[][] = Array.from({ length: cfg.rows }, (_, r) =>
      Array.from({ length: cfg.cols }, (_, c) => ({
        row: r,
        col: c,
        isMine: false,
        isRevealed: false,
        isFlagged: false,
        neighborCount: 0,
      }))
    );
    setBoard(initialBoard);
    setStatus('idle');
    setMinesLeft(cfg.mines);
  }, [config]);

  useEffect(() => {
    initGame();
  }, [config, initGame]);

  const checkWin = (currentBoard: Cell[][]) => {
    for (let r = 0; r < config.rows; r++) {
      for (let c = 0; c < config.cols; c++) {
        const cell = currentBoard[r][c];
        if (!cell.isMine && !cell.isRevealed) {
          return false;
        }
      }
    }
    return true;
  };

  const revealCell = useCallback((row: number, col: number) => {
    if (status === 'won' || status === 'lost' || board[row][col].isRevealed || board[row][col].isFlagged) {
      return;
    }

    let currentBoard = board;

    if (status === 'idle') {
      currentBoard = placeMines(config.rows, config.cols, config.mines, row, col);
      setStatus('playing');
    }

    if (currentBoard[row][col].isMine) {
      // แพ้แล้ว (Game Over)
      let mineList: Cell[] = [];
      
      const lostBoard = currentBoard.map(r => r.map(c => {
        if (c.row === row && c.col === col) {
          return { ...c, isRevealed: true, triggeredMine: true };
        }
        if (c.isMine && !c.isFlagged && !(c.row === row && c.col === col)) {
          mineList.push(c);
          return c; // ยังไม่เปิดตรงนี้ รอทำ Staggered Reveal
        }
        if (!c.isMine && c.isFlagged) {
          return { ...c, wrongFlag: true, isRevealed: true };
        }
        return c;
      }));
      setBoard(lostBoard);
      setStatus('lost');

      // Staggered reveal for mines (สลับลำดับแล้วค่อยๆ เปิดทีละช่อง)
      for (let i = mineList.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [mineList[i], mineList[j]] = [mineList[j], mineList[i]];
      }
      
      let index = 0;
      revealIntervalRef.current = window.setInterval(() => {
        if (index >= mineList.length) {
          if (revealIntervalRef.current) clearInterval(revealIntervalRef.current);
          return;
        }
        const mine = mineList[index];
        setBoard(prev => {
          const next = prev.map(r => r.map(c => ({...c})));
          next[mine.row][mine.col].isRevealed = true;
          return next;
        });
        index++;
      }, 50); // ดีเลย์ 50ms ต่อหลุม

      return;
    }

    // กรณีปลอดภัย
    let newBoard = board.map(r => r.map(c => ({ ...c })));
    
    if (currentBoard[row][col].neighborCount === 0) {
      newBoard = revealEmptyCells(currentBoard, row, col, config.rows, config.cols);
    } else {
      newBoard = currentBoard.map(r => r.map(c => ({ ...c })));
      newBoard[row][col].isRevealed = true;
    }

    setBoard(newBoard);

    if (checkWin(newBoard)) {
      setStatus('won');
      // Auto-flag ระเบิดทั้งหมดที่เหลือตอนชนะ
      const wonBoard = newBoard.map(r => r.map(c => c.isMine && !c.isFlagged ? { ...c, isFlagged: true } : c));
      setBoard(wonBoard);
      setMinesLeft(0);
    }
  }, [board, status, config]);

  const toggleFlag = useCallback((row: number, col: number) => {
    if (status === 'won' || status === 'lost' || board[row][col].isRevealed) {
      return;
    }

    const cell = board[row][col];
    const newBoard = board.map(r => r.map(c => ({ ...c })));
    
    if (cell.isFlagged) {
      newBoard[row][col].isFlagged = false;
      setMinesLeft(prev => prev + 1);
    } else {
      newBoard[row][col].isFlagged = true;
      setMinesLeft(prev => prev - 1);
    }

    setBoard(newBoard);
  }, [board, status]);

  return { board, status, minesLeft, initGame, revealCell, toggleFlag };
}
