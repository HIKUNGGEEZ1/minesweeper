import React, { useState } from 'react';
import { GameConfig, DIFFICULTIES } from '../types';

interface DifficultySelectorProps {
  currentConfig: GameConfig;
  onSelect: (config: GameConfig) => void;
}

export const DifficultySelector: React.FC<DifficultySelectorProps> = ({ currentConfig, onSelect }) => {
  const [isCustom, setIsCustom] = useState(false);
  const [customRows, setCustomRows] = useState(10);
  const [customCols, setCustomCols] = useState(10);
  const [customMines, setCustomMines] = useState(10);

  const handleCustomApply = () => {
    // Validate values
    const rows = Math.max(9, Math.min(30, customRows));
    const cols = Math.max(9, Math.min(50, customCols));
    const maxMines = Math.floor((rows * cols) * 0.85); // ป้องกันการใส่ mine เกิน 85% ของพื้นที่
    const mines = Math.max(1, Math.min(maxMines, customMines));
    
    setCustomRows(rows);
    setCustomCols(cols);
    setCustomMines(mines);
    onSelect({ label: 'Custom', rows, cols, mines });
  };

  return (
    <div className="mb-4 bg-gray-300 p-2 border-t-[3px] border-l-[3px] border-gray-500 border-b-[3px] border-r-[3px] border-white max-w-full overflow-x-auto">
      <div className="flex gap-2 min-w-max">
        {DIFFICULTIES.map(diff => (
          <button
            key={diff.label}
            onClick={() => { setIsCustom(false); onSelect(diff); }}
            className={`px-3 py-1 text-sm sm:text-base font-semibold ${!isCustom && currentConfig.label === diff.label ? 'border border-gray-400 bg-gray-200 text-black' : 'bg-gray-300 border-t-2 border-l-2 border-white border-b-2 border-r-2 border-gray-500 active:bg-gray-200 text-gray-800'}`}
          >
            {diff.label}
          </button>
        ))}
        <button
            onClick={() => setIsCustom(true)}
            className={`px-3 py-1 text-sm sm:text-base font-semibold ${isCustom || currentConfig.label === 'Custom' ? 'border border-gray-400 bg-gray-200 text-black' : 'bg-gray-300 border-t-2 border-l-2 border-white border-b-2 border-r-2 border-gray-500 active:bg-gray-200 text-gray-800'}`}
          >
            Custom
        </button>
      </div>

      {isCustom && (
        <div className="flex flex-wrap gap-3 items-end mt-3 p-2 bg-gray-200 border border-gray-400 min-w-max">
          <div>
            <label className="block text-xs text-gray-700 font-bold mb-1">Rows (9-30)</label>
            <input type="number" value={customRows} onChange={e => setCustomRows(Number(e.target.value))} className="w-16 px-1 border-t-2 border-l-2 border-gray-500 border-b-2 border-r-2 border-white bg-gray-100 outline-none" />
          </div>
          <div>
            <label className="block text-xs text-gray-700 font-bold mb-1">Cols (9-50)</label>
            <input type="number" value={customCols} onChange={e => setCustomCols(Number(e.target.value))} className="w-16 px-1 border-t-2 border-l-2 border-gray-500 border-b-2 border-r-2 border-white bg-gray-100 outline-none" />
          </div>
          <div>
            <label className="block text-xs text-gray-700 font-bold mb-1">Mines</label>
            <input type="number" value={customMines} onChange={e => setCustomMines(Number(e.target.value))} className="w-16 px-1 border-t-2 border-l-2 border-gray-500 border-b-2 border-r-2 border-white bg-gray-100 outline-none" />
          </div>
          <button 
            onClick={handleCustomApply}
            className="bg-gray-300 border-t-2 border-l-2 border-white border-b-2 border-r-2 border-gray-500 px-3 py-1 active:bg-gray-200 text-sm font-bold"
          >
            Apply
          </button>
        </div>
      )}
    </div>
  );
};
