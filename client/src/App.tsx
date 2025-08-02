import { useState, useEffect } from "react";
import { useSpotGame } from "./lib/stores/useSpotGame";
import { useAudio } from "./lib/stores/useAudio";
import LevelSelect from "./components/game/LevelSelect";
import GameBoard from "./components/game/GameBoard";
import GameUI from "./components/game/GameUI";
import "@fontsource/inter";

function App() {
  const { gamePhase, currentLevel } = useSpotGame();
  const { toggleMute } = useAudio();
  const [showCanvas, setShowCanvas] = useState(false);

  // Show the canvas once everything is loaded
  useEffect(() => {
    setShowCanvas(true);
  }, []);

  // Initialize audio on first user interaction
  useEffect(() => {
    const handleFirstInteraction = () => {
      // Unmute audio on first interaction if needed
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('keydown', handleFirstInteraction);
    };

    document.addEventListener('click', handleFirstInteraction);
    document.addEventListener('keydown', handleFirstInteraction);

    return () => {
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('keydown', handleFirstInteraction);
    };
  }, []);

  if (!showCanvas) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="text-2xl font-bold text-gray-700">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 to-purple-50">
      {gamePhase === 'menu' && <LevelSelect />}
      
      {gamePhase === 'playing' && (
        <>
          <GameBoard />
          <GameUI />
        </>
      )}

      {gamePhase === 'levelComplete' && (
        <>
          <GameBoard />
          <GameUI />
        </>
      )}

      {gamePhase === 'gameComplete' && (
        <div className="min-h-screen flex items-center justify-center">
          <div className="bg-white rounded-xl shadow-2xl p-8 text-center max-w-md">
            <h1 className="text-3xl font-bold text-green-600 mb-4">🎉 Congratulations!</h1>
            <p className="text-lg text-gray-700 mb-6">
              You've completed all levels! You're a true difference detective!
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
