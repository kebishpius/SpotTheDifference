# Overview

Spot the Difference is an interactive web-based game built with React that challenges players to find differences between two similar images across 10 progressively difficult levels with unique themes. The game features a timer system with 5-second penalties for incorrect guesses, scoring mechanism, level progression, and responsive design for desktop, tablet, and mobile devices. Players must find all differences within the time limit to unlock new levels and advance through increasingly challenging stages from easy garden scenes to complex cyberpunk cityscapes.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The application uses a React-based single-page application (SPA) with TypeScript, built using Vite as the build tool. The frontend follows a component-based architecture with clear separation between game logic and UI components:

- **State Management**: Zustand stores handle game state (`useSpotGame`), audio state (`useAudio`), and general game phases (`useGame`)
- **Component Structure**: Game components are organized in `/client/src/components/game/` including `GameBoard`, `GameUI`, `LevelSelect`, and `DifferenceMarker`
- **UI Framework**: Extensive use of Radix UI primitives with custom styling via Tailwind CSS
- **Responsive Design**: Mobile-first approach with responsive breakpoints for different screen sizes

## Backend Architecture
The application uses a Node.js Express server with a minimal API structure:

- **Server Framework**: Express.js with TypeScript support
- **Development Setup**: Vite integration for hot module replacement during development
- **Storage Interface**: Modular storage system with in-memory implementation (`MemStorage`) and database schema ready for PostgreSQL integration
- **Build Process**: ESBuild for production server bundling

## Game Logic Design
The core game mechanics are handled through React state management:

- **Level System**: 10 predefined levels with increasing difficulty and unique themes:
  - Levels 1-2: Easy (3-4 differences, 90-80 seconds)
  - Levels 3-4: Medium (5-6 differences, 75-70 seconds)  
  - Levels 5-7: Hard (7-9 differences, 70-55 seconds)
  - Levels 8-9: Expert (10-11 differences, 50-45 seconds)
  - Level 10: Master (15 differences, 40 seconds)
- **Difference Detection**: Click-based interaction system with coordinate-based hit detection using radius calculations
- **Timer System**: Real-time countdown with automatic game ending when time expires
- **Time Penalty System**: 5-second time deduction for each incorrect guess
- **Progression System**: Level unlocking mechanism where completing a level unlocks the next one
- **Scoring System**: Point-based rewards (100 points per difference found)

## Audio System
Custom audio management with mute/unmute functionality:

- **Audio Store**: Centralized audio state management with support for background music, hit sounds, and success sounds
- **User Interaction**: Audio starts muted by default and can be toggled by user preference
- **Sound Effects**: Differentiated audio feedback for correct hits and level completion

## External Dependencies

- **Frontend Framework**: React 18 with TypeScript and Vite for development/build tooling
- **UI Components**: Radix UI primitives for accessible, unstyled components
- **Styling**: Tailwind CSS for utility-first styling with custom theme configuration
- **State Management**: Zustand for lightweight state management with middleware support
- **Database ORM**: Drizzle ORM configured for PostgreSQL with Neon Database serverless integration
- **Session Management**: Connect-pg-simple for PostgreSQL session storage
- **Development Tools**: ESBuild for production builds, PostCSS for CSS processing
- **3D Graphics**: Three.js ecosystem (@react-three/fiber, @react-three/drei) indicating potential 3D features
- **Audio Support**: Built-in Web Audio API through HTML5 audio elements
- **Responsive Design**: Custom mobile detection hooks and responsive image handling

The application is structured to support future enhancements including 3D graphics capabilities, persistent user data storage, and potential multiplayer features through the established backend infrastructure.