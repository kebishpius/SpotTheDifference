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
      { id: 1, x: 150, y: 185, radius: 25, found: false }, // Missing pink flower
      { id: 2, x: 90, y: 95, radius: 25, found: false }, // Extra chimney
      { id: 3, x: 152, y: 132, radius: 25, found: false } // Different window color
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
      { id: 1, x: 52, y: 147, radius: 20, found: false }, // Window turned off
      { id: 2, x: 105, y: 270, radius: 25, found: false }, // Missing red car
      { id: 3, x: 405, y: 230, radius: 15, found: false }, // Green light turned red
      { id: 4, x: 151, y: 95, radius: 15, found: false } // Extra antenna on building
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
      { id: 1, x: 87, y: 140, radius: 20, found: false }, // Missing coconuts
      { id: 2, x: 187, y: 207, radius: 20, found: false }, // Blue chair is green
      { id: 3, x: 430, y: 135, radius: 20, found: false }, // White sail is red
      { id: 4, x: 150, y: 240, radius: 20, found: false }, // Extra starfish
      { id: 5, x: 380, y: 220, radius: 15, found: false } // Extra crab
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
      { id: 1, x: 200, y: 90, radius: 20, found: false }, // Missing snow cap
      { id: 2, x: 222, y: 205, radius: 15, found: false }, // Different window color
      { id: 3, x: 225, y: 150, radius: 20, found: false }, // No smoke
      { id: 4, x: 90, y: 220, radius: 15, found: false }, // Extra flower
      { id: 5, x: 207, y: 130, radius: 18, found: false }, // Extra bird
      { id: 6, x: 280, y: 235, radius: 15, found: false } // Extra rock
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
      { id: 1, x: 50, y: 30, radius: 15, found: false }, // Missing star
      { id: 2, x: 170, y: 150, radius: 18, found: false }, // Different colored solar panel
      { id: 3, x: 231, y: 98, radius: 12, found: false }, // Green antenna light
      { id: 4, x: 410, y: 95, radius: 12, found: false }, // Extra crater on moon
      { id: 5, x: 125, y: 162, radius: 18, found: false }, // Missing asteroid
      { id: 6, x: 180, y: 180, radius: 15, found: false }, // Extra comet
      { id: 7, x: 327, y: 150, radius: 12, found: false } // Extra space station module
    ]
  }
];

export const getLevelById = (id: number): Level | undefined => {
  return levels.find(level => level.id === id);
};
