import { useEffect, useRef, useState } from "react";
import { useSpotGame } from "../../lib/stores/useSpotGame";
import { useAudio } from "../../lib/stores/useAudio";
import { getLevelById } from "../../lib/gameData";
import DifferenceMarker from "./DifferenceMarker";

export default function GameBoard() {
  const { 
    currentLevel, 
    foundDifferences, 
    markDifference, 
    applyTimePenalty,
    setTimer, 
    tick, 
    gamePhase 
  } = useSpotGame();
  const { playHit, playSuccess } = useAudio();
  const [clickPosition, setClickPosition] = useState<{x: number, y: number} | null>(null);
  const [showIncorrect, setShowIncorrect] = useState(false);
  const gameAreaRef = useRef<HTMLDivElement>(null);

  const level = getLevelById(currentLevel);

  useEffect(() => {
    if (!level || gamePhase !== 'playing') return;

    // Set up the game timer
    const timer = setInterval(() => {
      tick();
    }, 1000);

    setTimer(timer);

    // Set initial time and total differences
    useSpotGame.setState({ 
      timeRemaining: level.timeLimit,
      totalDifferences: level.differences.length 
    });

    return () => {
      clearInterval(timer);
    };
  }, [level, gamePhase, tick, setTimer]);

  const handleImageClick = (event: React.MouseEvent<HTMLImageElement>, imageType: 'original' | 'modified') => {
    if (gamePhase !== 'playing' || !level) return;

    const rect = event.currentTarget.getBoundingClientRect();
    
    // Calculate relative position within the clicked image
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    // Convert to SVG coordinates (500x300)
    const imageX = (x / rect.width) * 500;
    const imageY = (y / rect.height) * 300;

    // Check if click is on a difference
    const clickedDifference = level.differences.find(diff => {
      const distance = Math.sqrt(
        Math.pow(imageX - diff.x, 2) + Math.pow(imageY - diff.y, 2)
      );
      return distance <= diff.radius && !foundDifferences.includes(diff.id);
    });

    if (clickedDifference) {
      markDifference(clickedDifference.id);
      playHit();
      
      // Check if this was the last difference
      if (foundDifferences.length + 1 === level.differences.length) {
        setTimeout(() => {
          playSuccess();
        }, 300);
      }
    } else {
      // Apply 5 second time penalty for incorrect guess
      applyTimePenalty();
      
      // Show incorrect click feedback - convert back to relative position for UI
      const gameAreaRect = gameAreaRef.current?.getBoundingClientRect();
      const relativeX = gameAreaRect ? event.clientX - gameAreaRect.left : x;
      const relativeY = gameAreaRect ? event.clientY - gameAreaRect.top : y;
      
      setClickPosition({ x: relativeX, y: relativeY });
      setShowIncorrect(true);
      setTimeout(() => {
        setShowIncorrect(false);
        setClickPosition(null);
      }, 800);
    }
  };

  if (!level) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Level not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-6xl w-full">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Level {level.id}: {level.name}
          </h2>
          <p className="text-gray-600">
            Find {level.differences.length} differences • {foundDifferences.length} found
          </p>
        </div>

        <div 
          ref={gameAreaRef}
          className="relative flex flex-col lg:flex-row gap-4 justify-center items-center"
        >
          {/* Original Image */}
          <div className="relative">
            <h3 className="text-center text-lg font-semibold text-gray-700 mb-2">Original</h3>
            <div className="relative border-4 border-gray-300 rounded-lg overflow-hidden">
              <img
                src={level.originalImage}
                alt="Original"
                className="w-full max-w-md h-auto cursor-crosshair"
                onClick={(e) => handleImageClick(e, 'original')}
                draggable={false}
                style={{ userSelect: 'none' }}
              />
              
              {/* Difference markers for original image */}
              {level.differences.map(diff => (
                foundDifferences.includes(diff.id) && (
                  <DifferenceMarker
                    key={`original-${diff.id}`}
                    x={diff.x}
                    y={diff.y}
                    radius={diff.radius}
                    found={true}
                  />
                )
              ))}
            </div>
          </div>

          {/* VS Divider */}
          <div className="flex items-center justify-center lg:mx-4">
            <div className="bg-blue-500 text-white px-4 py-2 rounded-full font-bold text-lg">
              VS
            </div>
          </div>

          {/* Modified Image */}
          <div className="relative">
            <h3 className="text-center text-lg font-semibold text-gray-700 mb-2">Find the Differences</h3>
            <div className="relative border-4 border-gray-300 rounded-lg overflow-hidden">
              <img
                src={level.modifiedImage}
                alt="Modified"
                className="w-full max-w-md h-auto cursor-crosshair"
                onClick={(e) => handleImageClick(e, 'modified')}
                draggable={false}
                style={{ userSelect: 'none' }}
              />
              
              {/* Difference markers for modified image */}
              {level.differences.map(diff => (
                foundDifferences.includes(diff.id) && (
                  <DifferenceMarker
                    key={`modified-${diff.id}`}
                    x={diff.x}
                    y={diff.y}
                    radius={diff.radius}
                    found={true}
                  />
                )
              ))}
            </div>
          </div>

          {/* Incorrect click indicator */}
          {showIncorrect && clickPosition && (
            <div
              className="absolute pointer-events-none z-10"
              style={{
                left: clickPosition.x - 15,
                top: clickPosition.y - 15,
              }}
            >
              <div className="w-8 h-8 border-4 border-red-500 rounded-full animate-ping"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-red-500 font-bold text-xl">✗</span>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          Click on the differences you find in either image
        </div>
      </div>
    </div>
  );
}
