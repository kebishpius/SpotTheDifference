import { useSpotGame } from "../../lib/stores/useSpotGame";
import { levels } from "../../lib/gameData";
import { Lock, Star, Clock } from "lucide-react";

export default function LevelSelect() {
  const { startLevel, unlockedLevels } = useSpotGame();

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "text-green-600";
      case "Medium": return "text-yellow-600";
      case "Hard": return "text-red-600";
      default: return "text-gray-600";
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-4xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🔍 Spot the Difference
          </h1>
          <p className="text-lg text-gray-600">
            Find all the differences between two images!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {levels.map((level) => {
            const isUnlocked = level.id <= unlockedLevels;
            
            return (
              <div
                key={level.id}
                className={`relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 transition-all duration-300 ${
                  isUnlocked 
                    ? "hover:shadow-lg cursor-pointer border-2 border-transparent hover:border-blue-300" 
                    : "opacity-50 cursor-not-allowed"
                }`}
                onClick={() => isUnlocked && startLevel(level.id)}
              >
                {!isUnlocked && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20 rounded-xl">
                    <Lock className="w-8 h-8 text-gray-600" />
                  </div>
                )}

                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800 mb-2">
                    Level {level.id}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-3">
                    {level.name}
                  </h3>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-center gap-2">
                      <Star className="w-4 h-4" />
                      <span className={`font-medium ${getDifficultyColor(level.difficulty)}`}>
                        {level.difficulty}
                      </span>
                    </div>

                    <div className="flex items-center justify-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span className="text-gray-600">
                        {formatTime(level.timeLimit)}
                      </span>
                    </div>

                    <div className="text-gray-500">
                      {level.differences.length} differences
                    </div>
                  </div>

                  {isUnlocked && (
                    <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors w-full">
                      Play Level
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center text-gray-500 text-sm">
          Complete levels to unlock new challenges!
        </div>
      </div>
    </div>
  );
}
