# Rick and Morty Character Explorer

A modern React application built with TypeScript and TanStack Query for exploring Rick and Morty characters using the [Rick and Morty API](https://rickandmortyapi.com/).

## 🚀 Features

- **Character Search**: Real-time character search with debounced input
- **Pagination**: Navigate through pages of characters
- **Character Details**: View detailed information about each character
- **Episode List**: See all episodes where a character appeared
- **Error Handling**: Graceful error handling with retry functionality
- **Loading States**: Smooth loading states for better UX
- **Responsive Design**: Works on all device sizes

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TanStack Query v5** - Data fetching and caching
- **React Router v6** - Client-side routing
- **Axios** - HTTP client

## 📁 Project Structure

```
src/
├── api/                    # API service layer
│   ├── client.ts          # Axios configuration
│   ├── endpoints.ts       # API endpoint definitions
│   └── types.ts           # TypeScript types for API responses
├── components/            # React components
│   ├── characters/        # Character-related components
│   ├── common/           # Reusable common components
│   └── episodes/         # Episode-related components
├── hooks/                # Custom React hooks
│   ├── useCharacters.ts  # TanStack Query hook for characters list
│   ├── useCharacter.ts   # TanStack Query hook for character details
│   └── useDebounce.ts    # Debounce hook for search
├── pages/                # Page components
│   ├── CharactersPage.tsx        # Main characters list page
│   └── CharacterDetailsPage.tsx  # Character details page
├── utils/                # Utility functions and constants
│   └── constants.ts      # Configuration constants
├── App.tsx               # Main app component with routing
└── main.tsx             # Application entry point
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd RM-explorer
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 🎯 Key Architecture Decisions

### API Layer

- **Centralized API client** using Axios with interceptors for error handling
- **Type-safe endpoints** with full TypeScript support
- **Separation of concerns** between API logic and UI components

### State Management

- **TanStack Query** for server state management
- Automatic caching and background refetching
- Optimized query keys for efficient cache invalidation
- `placeholderData` for smooth pagination UX

### Custom Hooks

- **useCharacters**: Handles character list fetching with pagination and search
- **useCharacter**: Fetches character details and associated episodes in parallel
- **useDebounce**: Prevents excessive API calls during search typing

### Component Architecture

- **Separation of concerns**: Components, hooks, and API logic are clearly separated
- **Reusable components**: LoadingSpinner, ErrorMessage, ErrorBoundary
- **Type safety**: All props and data are fully typed with TypeScript

## 🔍 Code Quality

- ✅ Strict TypeScript configuration
- ✅ Proper error boundaries for fault tolerance
- ✅ Loading and error states for all async operations
- ✅ Clean component structure with single responsibility
- ✅ Proper use of React hooks and best practices
- ✅ Type-safe API layer with full TypeScript support

## 📱 Features Walkthrough

### Characters Page

- Browse all Rick and Morty characters
- Search by character name with real-time filtering
- Pagination to navigate through results
- Click any character to view details

### Character Details Page

- Character image and basic information
- Status indicator (Alive, Dead, Unknown)
- Origin and last known location
- Complete list of episode appearances with air dates

## 🎨 UI/UX Highlights

- Modern gradient backgrounds
- Smooth hover effects and transitions
- Responsive grid layouts
- Clear visual feedback for all interactions
- Professional color scheme with purple/blue gradients

## 📝 License

This project is for educational purposes as part of a bootcamp application.

## 🙏 Acknowledgments

- [Rick and Morty API](https://rickandmortyapi.com/) for the excellent free API
- Rick and Morty created by Justin Roiland and Dan Harmon
