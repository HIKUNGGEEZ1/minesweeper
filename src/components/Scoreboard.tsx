import React, { useEffect, useState } from 'react';
import { BestTime } from '../types';

interface ScoreboardProps {
  onClose: () => void;
}

export const Scoreboard: React.FC<ScoreboardProps> = ({ onClose }) => {
  const [bestTimes, setBestTimes] = useState<BestTime[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('minesweeper_best_times');
    if (stored) {
      setBestTimes(JSON.parse(stored));
    }
  }, []);

  const clearScores = () => {
    localStorage.removeItem('minesweeper_best_times');
    setBestTimes([]);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-300 border-t-4 border-l-4 border-white border-b-4 border-r-4 border-gray-500 p-6 max-w-md w-full shadow-2xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800 tracking-wide">🏆 Best Times</h2>
          <button onClick={onClose} className="font-bold text-lg bg-gray-300 border-t-2 border-l-2 border-white border-b-2 border-r-2 border-gray-500 px-2 active:border-gray-500 active:border-t-2 active:border-l-2 active:bg-gray-200">X</button>
        </div>

        <div className="bg-white border-2 border-gray-500 p-2 min-h-[200px]">
          {bestTimes.length === 0 ? (
            <p className="text-center text-gray-500 mt-10 font-medium">No records yet. Play a game!</p>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  <th className="py-2 px-1">Difficulty</th>
                  <th className="py-2 px-1 text-right">Time (s)</th>
                  <th className="py-2 px-1 text-right">Date</th>
                </tr>
              </thead>
              <tbody>
                {bestTimes.map((bt, i) => (
                  <tr key={i} className="border-b border-gray-200">
                    <td className="py-2 px-1 font-semibold text-gray-700">{bt.difficulty}</td>
                    <td className="py-2 px-1 text-right text-red-600 font-mono font-bold">{bt.seconds}</td>
                    <td className="py-2 px-1 text-right text-sm text-gray-500">{new Date(bt.date).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="mt-4 flex justify-end">
          <button 
            onClick={clearScores}
            className="text-sm bg-gray-300 border-t-2 border-l-2 border-white border-b-2 border-r-2 border-gray-500 px-3 py-1 active:border-gray-500 active:border-t-2 active:border-l-2 active:bg-gray-200 font-bold"
          >
            Clear Scores
          </button>
        </div>
      </div>
    </div>
  );
};
