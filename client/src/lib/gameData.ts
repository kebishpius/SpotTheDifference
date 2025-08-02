import { Level } from "./stores/useSpotGame";

export const levels: Level[] = [
  {
    id: 1,
    name: "Garden Scene",
    originalImage: "/images/level1-original.svg",
    modifiedImage: "/images/level1-modified.svg",
    timeLimit: 120, // 2 minutes
    difficulty: "Easy",
    differences: [
      { id: 1, x: 150, y: 100, radius: 25, found: false },
      { id: 2, x: 300, y: 200, radius: 30, found: false },
      { id: 3, x: 450, y: 150, radius: 20, found: false }
    ]
  },
  {
    id: 2,
    name: "City Street",
    originalImage: "/images/level2-original.svg",
    modifiedImage: "/images/level2-modified.svg",
    timeLimit: 100, // 1 min 40 sec
    difficulty: "Easy",
    differences: [
      { id: 1, x: 120, y: 80, radius: 22, found: false },
      { id: 2, x: 280, y: 180, radius: 25, found: false },
      { id: 3, x: 420, y: 120, radius: 28, found: false },
      { id: 4, x: 350, y: 250, radius: 20, found: false }
    ]
  },
  {
    id: 3,
    name: "Beach Resort",
    originalImage: "/images/level3-original.svg",
    modifiedImage: "/images/level3-modified.svg",
    timeLimit: 90, // 1 min 30 sec
    difficulty: "Medium",
    differences: [
      { id: 1, x: 100, y: 90, radius: 18, found: false },
      { id: 2, x: 250, y: 160, radius: 22, found: false },
      { id: 3, x: 380, y: 110, radius: 20, found: false },
      { id: 4, x: 320, y: 220, radius: 25, found: false },
      { id: 5, x: 180, y: 280, radius: 18, found: false }
    ]
  },
  {
    id: 4,
    name: "Mountain Vista",
    originalImage: "/images/level4-original.svg",
    modifiedImage: "/images/level4-modified.svg",
    timeLimit: 80, // 1 min 20 sec
    difficulty: "Medium",
    differences: [
      { id: 1, x: 110, y: 70, radius: 15, found: false },
      { id: 2, x: 220, y: 140, radius: 18, found: false },
      { id: 3, x: 360, y: 90, radius: 20, found: false },
      { id: 4, x: 290, y: 200, radius: 16, found: false },
      { id: 5, x: 150, y: 260, radius: 19, found: false },
      { id: 6, x: 400, y: 180, radius: 17, found: false }
    ]
  },
  {
    id: 5,
    name: "Space Station",
    originalImage: "/images/level5-original.svg",
    modifiedImage: "/images/level5-modified.svg",
    timeLimit: 70, // 1 min 10 sec
    difficulty: "Hard",
    differences: [
      { id: 1, x: 95, y: 85, radius: 12, found: false },
      { id: 2, x: 185, y: 125, radius: 15, found: false },
      { id: 3, x: 275, y: 95, radius: 14, found: false },
      { id: 4, x: 365, y: 155, radius: 13, found: false },
      { id: 5, x: 140, y: 230, radius: 16, found: false },
      { id: 6, x: 320, y: 240, radius: 12, found: false },
      { id: 7, x: 420, y: 110, radius: 14, found: false }
    ]
  }
];

export const getLevelById = (id: number): Level | undefined => {
  return levels.find(level => level.id === id);
};
