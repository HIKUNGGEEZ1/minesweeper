import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { DIFFICULTIES, GameConfig, BestTime } from './types';
import { useGame } from './hooks/useGame';
import { useTimer } from './hooks/useTimer';
import { Header } from './components/Header';
import { Board } from './components/Board';
import { DifficultySelector } from './components/DifficultySelector';
import { Scoreboard } from './components/Scoreboard';

function App() {
  const [config, setConfig] = useState<GameConfig>(DIFFICULTIES[0]);
  const [showScoreboard, setShowScoreboard] = useState(false);
  
  const { board, status, minesLeft, initGame, revealCell, toggleFlag } = useGame(config);
  const { seconds, resetTimer } = useTimer(status === 'playing');

  // Handle Win Effect & Save Record
  useEffect(() => {
    if (status === 'won') {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        zIndex: 100
      });

      if (config.label !== 'Custom') {
        const stored = localStorage.getItem('minesweeper_best_times');
        const bestTimes: BestTime[] = stored ? JSON.parse(stored) : [];
        
        const existing = bestTimes.find(b => b.difficulty === config.label);
        if (!existing || seconds < existing.seconds) {
          const newBestTimes = bestTimes.filter(b => b.difficulty !== config.label);
          newBestTimes.push({
            difficulty: config.label,
            seconds,
            date: new Date().toISOString()
          });
          // Sort ลำดับความยาก
          newBestTimes.sort((a, b) => {
            const order = { 'Beginner': 1, 'Intermediate': 2, 'Expert': 3 };
            return (order[a.difficulty as keyof typeof order] || 4) - (order[b.difficulty as keyof typeof order] || 4);
          });
          localStorage.setItem('minesweeper_best_times', JSON.stringify(newBestTimes));
        }
      }
    }
  }, [status, config.label, seconds]);

  const handleReset = () => {
    initGame(config);
    resetTimer();
  };

  const handleConfigSelect = (newConfig: GameConfig) => {
    setConfig(newConfig);
    initGame(newConfig);
    resetTimer();
  };

  // Prevent right click menu on entire app
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    document.addEventListener('contextmenu', handleContextMenu);
    return () => document.removeEventListener('contextmenu', handleContextMenu);
  }, []);

  return (
    <div className="min-h-screen bg-teal-800 flex flex-col items-center py-6 px-2 sm:px-4 font-sans select-none overflow-x-hidden">
      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-6 drop-shadow-md tracking-widest text-center">
        MINESWEEPER
      </h1>
      
      <div className="max-w-full flex flex-col items-center">
        <DifficultySelector currentConfig={config} onSelect={handleConfigSelect} />

        <div className="bg-gray-300 p-3 sm:p-4 border-t-4 border-l-4 border-white border-b-4 border-r-4 border-gray-500 shadow-2xl inline-block max-w-full">
          <Header 
            minesLeft={minesLeft} 
            timer={seconds} 
            status={status} 
            onReset={handleReset}
            onOpenScoreboard={() => setShowScoreboard(true)}
          />
          
          <div className="overflow-auto max-w-[95vw] max-h-[65vh] touch-pan-x touch-pan-y shadow-inner border-t-[3px] border-l-[3px] border-gray-500 border-b-[3px] border-r-[3px] border-white">
            <Board 
              board={board} 
              onCellClick={revealCell} 
              onCellContextMenu={toggleFlag} 
            />
          </div>
        </div>
      </div>

      {showScoreboard && <Scoreboard onClose={() => setShowScoreboard(false)} />}
    </div>
  );
}

export default App;
