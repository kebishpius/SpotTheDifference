import { Level } from "./stores/useSpotGame";

export const levels: Level[] = [
  {
    id: 1,
    name: "Garden Scene",
    originalImage: "/images/level1-original.svg",
    modifiedImage: "/images/level1-modified.svg",
    timeLimit: 90, // 1 min 30 sec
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
    timeLimit: 80, // 1 min 20 sec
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
    timeLimit: 75, // 1 min 15 sec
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
    timeLimit: 70, // 1 min 10 sec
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
  },
  {
    id: 6,
    name: "Underwater World",
    originalImage: "/images/level6-original.svg",
    modifiedImage: "/images/level6-modified.svg",
    timeLimit: 60, // 1 minute
    difficulty: "Hard",
    differences: [
      { id: 1, x: 50, y: 250, radius: 15, found: false }, // Missing bubble
      { id: 2, x: 180, y: 290, radius: 25, found: false }, // Different colored coral (pink to purple)
      { id: 3, x: 380, y: 140, radius: 18, found: false }, // Different colored fish (blue to pink)
      { id: 4, x: 150, y: 170, radius: 20, found: false }, // Extra octopus
      { id: 5, x: 315, y: 270, radius: 15, found: false }, // Extra treasure chest
      { id: 6, x: 90, y: 80, radius: 12, found: false }, // Different submarine window (blue to red)
      { id: 7, x: 65, y: 140, radius: 15, found: false }, // Extra school of fish
      { id: 8, x: 350, y: 242, radius: 15, found: false } // Missing starfish arm
    ]
  },
  {
    id: 7,
    name: "Medieval Castle",
    originalImage: "/images/level7-original.svg",
    modifiedImage: "/images/level7-modified.svg",
    timeLimit: 55, // 55 seconds
    difficulty: "Hard",
    differences: [
      { id: 1, x: 100, y: 50, radius: 25, found: false }, // Missing cloud
      { id: 2, x: 187, y: 110, radius: 15, found: false }, // Different colored window (blue to red)
      { id: 3, x: 147, y: 40, radius: 15, found: false }, // Different colored flag (red to green)
      { id: 4, x: 415, y: 130, radius: 30, found: false }, // Extra dragon
      { id: 5, x: 162, y: 85, radius: 12, found: false }, // Extra archer
      { id: 6, x: 360, y: 45, radius: 20, found: false }, // Different tower top (red to gold)
      { id: 7, x: 404, y: 175, radius: 15, found: false }, // Missing knight
      { id: 8, x: 90, y: 190, radius: 20, found: false }, // Extra catapult
      { id: 9, x: 309, y: 58, radius: 15, found: false } // Extra banner
    ]
  },
  {
    id: 8,
    name: "Jungle Adventure",
    originalImage: "/images/level8-original.svg",
    modifiedImage: "/images/level8-modified.svg",
    timeLimit: 50, // 50 seconds
    difficulty: "Expert",
    differences: [
      { id: 1, x: 170, y: 110, radius: 15, found: false }, // Different colored monkey (brown to red)
      { id: 2, x: 90, y: 70, radius: 12, found: false }, // Missing red parrot
      { id: 3, x: 252, y: 80, radius: 12, found: false }, // Different colored butterfly (pink to green)
      { id: 4, x: 330, y: 240, radius: 12, found: false }, // Extra flower
      { id: 5, x: 350, y: 200, radius: 15, found: false }, // Missing spider
      { id: 6, x: 380, y: 180, radius: 15, found: false }, // Extra snake
      { id: 7, x: 120, y: 200, radius: 12, found: false }, // Extra frog
      { id: 8, x: 95, y: 110, radius: 15, found: false }, // Different vine direction
      { id: 9, x: 280, y: 70, radius: 12, found: false }, // Extra bird
      { id: 10, x: 205, y: 248, radius: 12, found: false } // Missing jaguar spot
    ]
  },
  {
    id: 9,
    name: "Arctic Expedition",
    originalImage: "/images/level9-original.svg",
    modifiedImage: "/images/level9-modified.svg",
    timeLimit: 45, // 45 seconds
    difficulty: "Expert",
    differences: [
      { id: 1, x: 250, y: 130, radius: 50, found: false }, // Missing mountain
      { id: 2, x: 400, y: 105, radius: 15, found: false }, // Different ice cap (white to pink)
      { id: 3, x: 150, y: 228, radius: 20, found: false }, // Different colored polar bear (white to cream)
      { id: 4, x: 290, y: 235, radius: 12, found: false }, // Missing small penguin
      { id: 5, x: 82, y: 245, radius: 12, found: false }, // Missing walrus tusk
      { id: 6, x: 430, y: 210, radius: 12, found: false }, // Different colored hat (snowman)
      { id: 7, x: 180, y: 160, radius: 25, found: false }, // Extra whale
      { id: 8, x: 160, y: 210, radius: 12, found: false }, // Extra fish
      { id: 9, x: 300, y: 190, radius: 15, found: false }, // Extra ice formation
      { id: 10, x: 250, y: 90, radius: 50, found: false }, // Extra aurora color
      { id: 11, x: 175, y: 115, radius: 15, found: false } // Extra whale spout
    ]
  },
  {
    id: 10,
    name: "Cyberpunk City",
    originalImage: "/images/level10-original.svg",
    modifiedImage: "/images/level10-modified.svg",
    timeLimit: 40, // 40 seconds
    difficulty: "Master",
    differences: [
      { id: 1, x: 28, y: 164, radius: 10, found: false }, // Different colored window (cyan to red)
      { id: 2, x: 147, y: 110, radius: 12, found: false }, // Missing window
      { id: 3, x: 250, y: 60, radius: 15, found: false }, // Different colored car (purple to green)
      { id: 4, x: 166, y: 253, radius: 12, found: false }, // Different colored robot eyes (red to green)
      { id: 5, x: 255, y: 55, radius: 15, found: false }, // Missing laser beam
      { id: 6, x: 370, y: 100, radius: 12, found: false }, // Extra cyber bird
      { id: 7, x: 210, y: 54, radius: 12, found: false }, // Extra neon sign
      { id: 8, x: 467, y: 230, radius: 18, found: false }, // Different building color (gray to red)
      { id: 9, x: 353, y: 46, radius: 10, found: false }, // Extra drone
      { id: 10, x: 100, y: 284, radius: 12, found: false }, // Extra cyber cat
      { id: 11, x: 287, y: 45, radius: 12, found: false }, // Extra hologram
      { id: 12, x: 30, y: 27, radius: 15, found: false }, // Missing digital rain
      { id: 13, x: 136, y: 83, radius: 10, found: false }, // Extra antenna
      { id: 14, x: 320, y: 85, radius: 12, found: false }, // Extra energy beam
      { id: 15, x: 460, y: 120, radius: 12, found: false } // Extra cyber fish
    ]
  }
];

export const getLevelById = (id: number): Level | undefined => {
  return levels.find(level => level.id === id);
};
