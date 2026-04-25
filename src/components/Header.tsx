import React from 'react';
import { GameStatus } from '../types';

interface HeaderProps {
  minesLeft: number;
  timer: number;
  status: GameStatus;
  onReset: () => void;
  onOpenScoreboard: () => void;
}

export const Header: React.FC<HeaderProps> = ({ minesLeft, timer, status, onReset, onOpenScoreboard }) => {
  
  const formatNumber = (num: number) => {
    if (num < -99) return '-99';
    if (num > 999) return '999';
    const absNum = Math.abs(num);
    const str = absNum.toString().padStart(3, '0');
    return num < 0 ? `-${str.slice(1)}` : str;
  };

  const getEmoji = () => {
    switch (status) {
      case 'won': return '😎';
      case 'lost': return '😵';
      case 'playing': return '🙂'; 
      default: return '🙂';
    }
  };

  return (
    <div className="bg-gray-300 p-2 border-t-[3px] border-l-[3px] border-gray-500 border-b-[3px] border-r-[3px] border-white flex justify-between items-center mb-4 min-w-[200px]">
      {/* Mines Left Counter */}
      <div className="bg-black text-red-500 font-digital text-3xl px-1 border-t-2 border-l-2 border-gray-500 border-b-2 border-r-2 border-white select-none w-16 text-right leading-none flex items-center justify-end h-10">
        {formatNumber(minesLeft)}
      </div>

      <div className="flex gap-2 items-center">
        {/* Reset Button */}
        <button 
          onClick={onReset}
          className={`w-10 h-10 flex items-center justify-center text-2xl bg-gray-300 border-t-2 border-l-2 border-white border-b-2 border-r-2 border-gray-500 active:border-t-2 active:border-l-2 active:border-gray-500 active:bg-gray-200 ${status === 'won' ? 'animate-spin-once' : ''}`}
        >
          {getEmoji()}
        </button>

        {/* Scoreboard Button */}
        <button 
          onClick={onOpenScoreboard}
          className="w-10 h-10 flex items-center justify-center text-xl bg-gray-300 border-t-2 border-l-2 border-white border-b-2 border-r-2 border-gray-500 active:border-t-2 active:border-l-2 active:border-gray-500 active:bg-gray-200"
          title="Best Times"
        >
          🏆
        </button>
      </div>

      {/* Timer */}
      <div className="bg-black text-red-500 font-digital text-3xl px-1 border-t-2 border-l-2 border-gray-500 border-b-2 border-r-2 border-white select-none w-16 text-right leading-none flex items-center justify-end h-10">
        {formatNumber(timer)}
      </div>
    </div>
  );
};
