import React, { useRef } from 'react';
import { Cell as CellType } from '../types';

interface CellProps {
  data: CellType;
  onClick: (row: number, col: number) => void;
  onContextMenu: (row: number, col: number) => void;
}

export const Cell: React.FC<CellProps> = ({ data, onClick, onContextMenu }) => {
  const { isRevealed, isFlagged, isMine, neighborCount, triggeredMine, wrongFlag } = data;

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    onContextMenu(data.row, data.col);
  };

  const getNumberColor = (count: number) => {
    switch (count) {
      case 1: return 'text-blue-600';
      case 2: return 'text-green-700';
      case 3: return 'text-red-600';
      case 4: return 'text-[#000080]'; // navy
      case 5: return 'text-red-900';
      case 6: return 'text-teal-600';
      case 7: return 'text-black';
      case 8: return 'text-gray-500';
      default: return '';
    }
  };

  // Long press for mobile
  const timerRef = useRef<number | null>(null);
  const handleTouchStart = () => {
    timerRef.current = window.setTimeout(() => {
      onContextMenu(data.row, data.col);
      timerRef.current = null;
    }, 300);
  };
  const handleTouchEnd = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      onClick(data.row, data.col);
    }
  };

  let content = null;
  if (isRevealed) {
    if (isMine) {
      content = '💣';
    } else if (wrongFlag) {
      content = (
        <div className="relative flex items-center justify-center">
          <span className="text-sm sm:text-base">🚩</span>
          <span className="absolute text-red-500 text-lg font-bold">❌</span>
        </div>
      );
    } else if (neighborCount > 0) {
      content = <span className={`font-bold text-lg leading-none ${getNumberColor(neighborCount)}`}>{neighborCount}</span>;
    }
  } else if (isFlagged) {
    content = '🚩';
  }

  // Styles
  let baseStyle = "w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-sm sm:text-base select-none cursor-default";
  
  if (!isRevealed) {
    baseStyle += " bg-gray-300 border-t-2 border-l-2 border-white border-b-2 border-r-2 border-gray-500 active:border-t active:border-l active:border-gray-500 active:bg-gray-200";
  } else {
    baseStyle += " border border-gray-400 bg-gray-200 animate-scale-in";
    if (triggeredMine) {
      baseStyle += " bg-red-500";
    }
  }

  return (
    <div
      className={baseStyle}
      onClick={() => onClick(data.row, data.col)}
      onContextMenu={handleContextMenu}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchMove={() => { if(timerRef.current) clearTimeout(timerRef.current) }}
    >
      {content}
    </div>
  );
};
