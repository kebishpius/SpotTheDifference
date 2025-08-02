import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type GamePhase = "menu" | "playing" | "levelComplete" | "gameComplete";

export interface Difference {
  id: number;
  x: number;
  y: number;
  radius: number;
  found: boolean;
}

export interface Level {
  id: number;
  name: string;
  originalImage: string;
  modifiedImage: string;
  differences: Difference[];
  timeLimit: number;
  difficulty: string;
}

interface SpotGameState {
  gamePhase: GamePhase;
  currentLevel: number;
  score: number;
  timeRemaining: number;
  foundDifferences: number[];
  totalDifferences: number;
  unlockedLevels: number;
  gameTimer: NodeJS.Timeout | null;
  
  // Actions
  startLevel: (levelId: number) => void;
  nextLevel: () => void;
  restartLevel: () => void;
  backToMenu: () => void;
  markDifference: (differenceId: number) => void;
  applyTimePenalty: () => void;
  tick: () => void;
  setTimer: (timer: NodeJS.Timeout | null) => void;
  unlockLevel: (levelId: number) => void;
  resetGame: () => void;
}

export const useSpotGame = create<SpotGameState>()(
  subscribeWithSelector((set, get) => ({
    gamePhase: "menu",
    currentLevel: 1,
    score: 0,
    timeRemaining: 0,
    foundDifferences: [],
    totalDifferences: 0,
    unlockedLevels: 1,
    gameTimer: null,
    
    startLevel: (levelId) => {
      const state = get();
      if (state.gameTimer) {
        clearInterval(state.gameTimer);
      }
      
      set({
        gamePhase: "playing",
        currentLevel: levelId,
        foundDifferences: [],
        score: 0,
        gameTimer: null
      });
    },
    
    nextLevel: () => {
      const state = get();
      const nextLevelId = state.currentLevel + 1;
      
      if (nextLevelId <= 10) {
        // Unlock next level
        set((state) => ({
          unlockedLevels: Math.max(state.unlockedLevels, nextLevelId)
        }));
        
        state.startLevel(nextLevelId);
      } else {
        set({ gamePhase: "gameComplete" });
      }
    },
    
    restartLevel: () => {
      const state = get();
      state.startLevel(state.currentLevel);
    },
    
    backToMenu: () => {
      const state = get();
      if (state.gameTimer) {
        clearInterval(state.gameTimer);
      }
      
      set({
        gamePhase: "menu",
        foundDifferences: [],
        score: 0,
        timeRemaining: 0,
        gameTimer: null
      });
    },
    
    markDifference: (differenceId) => {
      set((state) => {
        if (state.foundDifferences.includes(differenceId)) {
          return {};
        }
        
        const newFoundDifferences = [...state.foundDifferences, differenceId];
        const newScore = state.score + 100;
        
        // Check if level is complete
        if (newFoundDifferences.length === state.totalDifferences) {
          if (state.gameTimer) {
            clearInterval(state.gameTimer);
          }
          
          return {
            foundDifferences: newFoundDifferences,
            score: newScore,
            gamePhase: "levelComplete" as GamePhase,
            gameTimer: null
          };
        }
        
        return {
          foundDifferences: newFoundDifferences,
          score: newScore
        };
      });
    },
    
    applyTimePenalty: () => {
      set((state) => {
        const newTime = Math.max(0, state.timeRemaining - 5);
        
        if (newTime <= 0) {
          if (state.gameTimer) {
            clearInterval(state.gameTimer);
          }
          
          return {
            timeRemaining: 0,
            gamePhase: "levelComplete" as GamePhase,
            gameTimer: null
          };
        }
        
        return { timeRemaining: newTime };
      });
    },
    
    tick: () => {
      set((state) => {
        const newTime = state.timeRemaining - 1;
        
        if (newTime <= 0) {
          if (state.gameTimer) {
            clearInterval(state.gameTimer);
          }
          
          return {
            timeRemaining: 0,
            gamePhase: "levelComplete" as GamePhase,
            gameTimer: null
          };
        }
        
        return { timeRemaining: newTime };
      });
    },
    
    setTimer: (timer) => {
      set({ gameTimer: timer });
    },
    
    unlockLevel: (levelId) => {
      set((state) => ({
        unlockedLevels: Math.max(state.unlockedLevels, levelId)
      }));
    },
    
    resetGame: () => {
      const state = get();
      if (state.gameTimer) {
        clearInterval(state.gameTimer);
      }
      
      set({
        gamePhase: "menu",
        currentLevel: 1,
        score: 0,
        timeRemaining: 0,
        foundDifferences: [],
        totalDifferences: 0,
        unlockedLevels: 1,
        gameTimer: null
      });
    }
  }))
);
