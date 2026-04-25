import React from 'react';
import { Cell as CellType } from '../types';
import { Cell } from './Cell';

interface BoardProps {
  board: CellType[][];
  onCellClick: (row: number, col: number) => void;
  onCellContextMenu: (row: number, col: number) => void;
}

export const Board: React.FC<BoardProps> = ({ board, onCellClick, onCellContextMenu }) => {
  if (!board.length) return null;

  return (
    <div className="bg-gray-400 border-t-[3px] border-l-[3px] border-gray-500 border-b-[3px] border-r-[3px] border-white inline-block">
      <div 
        className="grid gap-[1px] bg-gray-400 w-max"
        style={{
          gridTemplateColumns: `repeat(${board[0].length}, max-content)`
        }}
      >
        {board.map((row, rIdx) => 
          row.map((cell, cIdx) => (
            <Cell
              key={`${rIdx}-${cIdx}`}
              data={cell}
              onClick={onCellClick}
              onContextMenu={onCellContextMenu}
            />
          ))
        )}
      </div>
    </div>
  );
};
