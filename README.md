# Spot the Difference Game

A modern, interactive web-based spot the difference game built with React and TypeScript. Challenge yourself across 10 progressively difficult levels with unique themes and increasing complexity.

## 🎮 Game Features

### Core Gameplay
- **10 Unique Levels**: Each with distinct themes and artwork
- **Progressive Difficulty**: From 3 differences (60 seconds) to 15 differences (40 seconds)
- **Time Penalty System**: 5-second penalty for incorrect guesses
- **Scoring System**: 100 points per difference found
- **Level Progression**: Complete levels to unlock new ones

### Level Themes
1. **Garden Paradise** (Easy) - 3 differences, 90 seconds
2. **City Skyline** (Easy) - 4 differences, 80 seconds
3. **Forest Adventure** (Medium) - 5 differences, 75 seconds
4. **Beach Scene** (Medium) - 6 differences, 70 seconds
5. **Space Station** (Hard) - 7 differences, 70 seconds
6. **Underwater World** (Hard) - 8 differences, 60 seconds
7. **Medieval Castle** (Hard) - 9 differences, 55 seconds
8. **Jungle Adventure** (Expert) - 10 differences, 50 seconds
9. **Arctic Expedition** (Expert) - 11 differences, 45 seconds
10. **Cyberpunk City** (Master) - 15 differences, 40 seconds

### Audio Features
- Background music with toggle control
- Sound effects for correct and incorrect clicks
- Level completion celebration sounds
- Mute/unmute functionality

### Responsive Design
- Mobile-first approach
- Touch-friendly interface
- Responsive breakpoints for tablets and desktops
- Optimized click detection for all screen sizes

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd spot-the-difference-game
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## 🏗️ Project Structure

```
├── client/
│   ├── public/
│   │   ├── images/          # Level SVG files
│   │   └── audio/           # Sound effects and music
│   ├── src/
│   │   ├── components/
│   │   │   └── game/        # Game-specific components
│   │   ├── lib/
│   │   │   ├── stores/      # Zustand state management
│   │   │   ├── gameData.ts  # Level definitions and differences
│   │   │   └── utils.ts     # Utility functions
│   │   ├── pages/           # Page components
│   │   ├── App.tsx          # Main application component
│   │   └── main.tsx         # Application entry point
├── server/                  # Express.js backend
├── shared/                  # Shared TypeScript schemas
└── README.md               # This file
```

## 🎯 How to Play

1. **Start the Game**: Click "Start Game" from the main menu
2. **Select Level**: Choose an unlocked level (initially only Level 1 is available)
3. **Find Differences**: Click on differences in either image
4. **Beat the Timer**: Find all differences before time runs out
5. **Avoid Penalties**: Wrong clicks subtract 5 seconds from your timer
6. **Progress**: Complete levels to unlock new challenges

### Controls
- **Click**: Select differences in images
- **Audio Toggle**: Enable/disable sound effects and music
- **Level Navigation**: Return to level select or restart current level

## 🛠️ Technical Implementation

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with custom components
- **State Management**: Zustand for lightweight, performant state handling
- **UI Components**: Radix UI primitives for accessibility

### Game Logic
- **Coordinate System**: SVG-based click detection with precise hit areas
- **Timer System**: Real-time countdown with automatic game ending
- **Difference Detection**: Radius-based collision detection for user clicks
- **Level Unlocking**: Progressive unlock system based on completion

### Backend Features
- **Express.js**: RESTful API server
- **Session Management**: PostgreSQL-backed sessions
- **Development Mode**: Hot module replacement support

### Performance Optimizations
- **Lazy Loading**: Components loaded on demand
- **Image Optimization**: SVG graphics for scalable, lightweight images
- **State Efficiency**: Minimal re-renders with optimized state updates
- **Mobile Performance**: Touch event optimization for responsive gameplay

## 🎨 Customization

### Adding New Levels

1. **Create SVG Images**: Add original and modified images to `client/public/images/`
2. **Define Differences**: Update `client/src/lib/gameData.ts` with new level data:

```typescript
{
  id: 11,
  name: "New Level",
  originalImage: "/images/level11-original.svg",
  modifiedImage: "/images/level11-modified.svg",
  timeLimit: 60,
  difficulty: "Hard",
  differences: [
    { id: 1, x: 100, y: 150, radius: 15, found: false }
    // Add more differences...
  ]
}
```

3. **Update Game Logic**: Modify the level limit in `useSpotGame.tsx` if needed

### Modifying Difficulty
- Adjust `timeLimit` for longer/shorter games
- Change `radius` values for easier/harder click detection
- Modify the time penalty in the `applyTimePenalty` function

### Styling Changes
- Edit Tailwind classes in components for visual updates
- Modify `tailwind.config.ts` for theme customization
- Update CSS animations in `index.css`

## 🧪 Testing

### Manual Testing Checklist
- [ ] All levels load correctly
- [ ] Click detection works accurately
- [ ] Timer counts down properly
- [ ] Time penalties apply correctly
- [ ] Level progression functions
- [ ] Audio controls work
- [ ] Responsive design on mobile/tablet
- [ ] Game completion flow

### Performance Testing
- [ ] SVG images load quickly
- [ ] No memory leaks during extended play
- [ ] Smooth animations on all devices
- [ ] Fast state updates during gameplay

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Deployment Options
- **Replit Deployments**: One-click deployment with automatic scaling
- **Vercel**: Connect GitHub repository for automatic deployments
- **Netlify**: Drag and drop build folder or connect git repository

### Environment Variables
Set up the following for production:
- `DATABASE_URL`: PostgreSQL connection string
- `NODE_ENV`: Set to "production"

## 🎵 Audio Credits

Sound effects and background music are placeholder assets. Replace with licensed audio for production use.

## 📈 Future Enhancements

### Planned Features
- [ ] Multiplayer mode with real-time competition
- [ ] Achievement system with unlockable rewards
- [ ] Custom level editor for user-generated content
- [ ] Leaderboards with global high scores
- [ ] Hint system for difficult differences
- [ ] Daily challenges with special rewards

### Technical Improvements
- [ ] Progressive Web App (PWA) support
- [ ] Advanced analytics tracking
- [ ] A/B testing framework
- [ ] Offline gameplay capability
- [ ] Social sharing integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

### Contribution Guidelines
- Follow TypeScript best practices
- Maintain responsive design principles
- Add tests for new functionality
- Update documentation for significant changes

## 📄 License

This project is licensed under the MIT License. See LICENSE file for details.

## 🆘 Support

For issues, questions, or suggestions:
- Create an issue in the repository
- Check existing documentation
- Review the troubleshooting section below

### Troubleshooting

**Game won't start**: Check browser console for JavaScript errors
**Images not loading**: Verify SVG files exist in `client/public/images/`
**Click detection issues**: Ensure SVG viewBox coordinates match difference data
**Performance problems**: Check for memory leaks and optimize image sizes

---

Built with ❤️ using React, TypeScript, and modern web technologies.