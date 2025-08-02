import { useSpotGame } from "../../lib/stores/useSpotGame";
import { useAudio } from "../../lib/stores/useAudio";
import { ArrowLeft, RotateCcw, Play, VolumeX, Volume2 } from "lucide-react";

export default function GameUI() {
  const { 
    gamePhase, 
    score, 
    timeRemaining, 
    foundDifferences, 
    totalDifferences,
    currentLevel,
    backToMenu,
    restartLevel,
    nextLevel
  } = useSpotGame();
  const { isMuted, toggleMute } = useAudio();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimeColor = () => {
    if (timeRemaining <= 10) return "text-red-500";
    if (timeRemaining <= 30) return "text-yellow-500";
    return "text-gray-700";
  };

  const isLevelComplete = foundDifferences.length === totalDifferences;
  const timeUp = timeRemaining <= 0;

  return (
    <>
      {/* Top UI Bar */}
      <div className="fixed top-0 left-0 right-0 bg-white shadow-lg z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={backToMenu}
              className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Menu</span>
            </button>
            
            <button
              onClick={restartLevel}
              className="flex items-center gap-2 bg-blue-100 hover:bg-blue-200 px-3 py-2 rounded-lg transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">Restart</span>
            </button>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-sm text-gray-500">Score</div>
              <div className="font-bold text-lg">{score}</div>
            </div>

            <div className="text-center">
              <div className="text-sm text-gray-500">Found</div>
              <div className="font-bold text-lg">
                {foundDifferences.length}/{totalDifferences}
              </div>
            </div>

            <div className="text-center">
              <div className="text-sm text-gray-500">Time</div>
              <div className={`font-bold text-lg ${getTimeColor()}`}>
                {formatTime(timeRemaining)}
              </div>
            </div>

            <button
              onClick={toggleMute}
              className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 p-2 rounded-lg transition-colors"
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Level Complete Modal */}
      {gamePhase === 'levelComplete' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md mx-4 text-center">
            {isLevelComplete ? (
              <>
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-2xl font-bold text-green-600 mb-4">
                  Level Complete!
                </h2>
                <p className="text-gray-700 mb-2">
                  You found all {totalDifferences} differences!
                </p>
                <p className="text-lg font-semibold text-blue-600 mb-6">
                  Score: {score} points
                </p>
                <div className="flex gap-3 justify-center">
                  <button
                    onClick={backToMenu}
                    className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Menu
                  </button>
                  <button
                    onClick={restartLevel}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Restart
                  </button>
                  {currentLevel < 10 && (
                    <button
                      onClick={nextLevel}
                      className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2"
                    >
                      <Play className="w-4 h-4" />
                      Next Level
                    </button>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="text-6xl mb-4">⏰</div>
                <h2 className="text-2xl font-bold text-red-600 mb-4">
                  Time's Up!
                </h2>
                <p className="text-gray-700 mb-2">
                  You found {foundDifferences.length} out of {totalDifferences} differences.
                </p>
                <p className="text-lg font-semibold text-blue-600 mb-6">
                  Score: {score} points
                </p>
                <div className="flex gap-3 justify-center">
                  <button
                    onClick={backToMenu}
                    className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Menu
                  </button>
                  <button
                    onClick={restartLevel}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Try Again
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
