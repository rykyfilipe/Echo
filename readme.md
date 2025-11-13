este fisierul asta exact ce face aplicatia mea : # 🎙️ Echo — Voice Notes, Reimagined

> Capture your thoughts effortlessly. Tag, organize and replay your voice — in a premium minimalist experience.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React Native](https://img.shields.io/badge/React%20Native-0.72+-61DAFB?logo=react)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-50.0+-000020?logo=expo)](https://expo.dev/)
[![Appwrite](https://img.shields.io/badge/Appwrite-1.4+-FD366E?logo=appwrite)](https://appwrite.io/)

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Core Features](#-core-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Project Structure](#-project-structure)
- [Database Schema](#-database-schema)
- [Design System](#-design-system)
- [Development Guide](#-development-guide)
- [API Integration](#-api-integration)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [Roadmap](#-roadmap)
- [License](#-license)
- [Contact](#-contact)

---

## 🌟 Overview

**Echo** is a modern mobile application built with **React Native (Expo)** designed for creators, programmers, and thinkers who need to capture ideas quickly without the clutter of traditional note-taking apps.

The app combines the simplicity of voice recording with intelligent organization through tagging, cloud synchronization, and an elegant minimalist interface. Whether you're brainstorming, documenting ideas, or just capturing fleeting thoughts, Echo keeps everything organized and accessible.

**Target Users:**
- Content creators and podcasters
- Software developers and engineers
- Students and researchers
- Busy professionals
- Creative thinkers

---

## 🧠 Core Features

### ✅ Voice Notes Management
- **High-Quality Recording**: Capture crystal-clear audio at up to 48kHz
- **Easy Playback**: Minimalist audio player with timeline scrubbing
- **Duration Display**: See recording length at a glance
- **Auto-Save**: Never lose a thought with automatic saving
- **Delete with Confirmation**: Prevent accidental deletions with a confirmation dialog

### 🏷️ Smart Tagging System
- **Create & Manage Tags**: Organize notes by topics, moods, or projects
- **Multi-Tag Support**: Assign multiple tags to a single note
- **Quick Filtering**: Instantly filter notes by tag
- **Tag Suggestions**: AI-powered suggestions (future version)
- **Rename & Delete Tags**: Full tag management capabilities

### ☁️ Cloud Synchronization
- **Powered by Appwrite**: Enterprise-grade backend infrastructure
- **Automatic Sync**: Seamless synchronization across devices
- **Secure Storage**: End-to-end encrypted audio files
- **Conflict Resolution**: Intelligent handling of concurrent updates
- **Backup & Recovery**: Automatic backups to cloud storage

### 🎨 Premium UI Design
- **Minimalist Interface**: Clean, distraction-free design
- **Dark/Light Mode**: Automatic theme detection or manual toggle
- **Smooth Animations**: Polished transitions and gestures
- **Responsive Layout**: Optimized for all screen sizes
- **Accessibility**: WCAG 2.1 AA compliant

### 🎧 Quick Playback Controls
- **Play/Pause Toggle**: Single-tap playback control
- **Timeline Scrubbing**: Seek to any point in the recording
- **Speed Control**: 0.5x, 1x, 1.5x, 2x playback speeds
- **Volume Control**: Integrated volume adjustment
- **Progress Indicator**: Visual feedback during playback

### ⚡ Offline Support
- **Offline Recording**: Record anytime, anywhere
- **Local Storage**: Notes stored locally until connection is available
- **Auto-Sync**: Automatic synchronization when online
- **Conflict Handling**: Merge changes intelligently
- **Storage Optimization**: Efficient local caching

### 📱 Home Screen Widgets (Coming Soon)
- **Quick Record Widget**: Start recording directly from home screen
- **Recent Notes Widget**: See your last 5 notes at a glance
- **Stats Widget**: Track daily recording time
- **Shortcut Actions**: Quick access to most-used features

---

## ⚙️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| React Native | 0.72+ | Cross-platform mobile development |
| Expo | 50.0+ | Development framework and EAS Build |
| TypeScript | 5.0+ | Type-safe development |
| Tamagui | 1.8+ | High-performance UI components |
| React Navigation | 6.11+ | Navigation and routing |
| Zustand | 4.4+ | Lightweight state management |

### Audio & Media
| Technology | Version | Purpose |
|-----------|---------|---------|
| Expo AV | 13.8+ | Audio recording and playback |
| React Native Reanimated | 3.3+ | Smooth animations |
| Audio Session Handler | - | Audio focus management |

### Backend & Storage
| Technology | Version | Purpose |
|-----------|---------|---------|
| Appwrite | 1.4+ | Backend-as-a-Service (BaaS) |
| Appwrite Auth | 1.4+ | User authentication |
| Appwrite Database | 1.4+ | Structured data storage |
| Appwrite Storage | 1.4+ | File storage for audio files |

### UI & Design
| Technology | Version | Purpose |
|-----------|---------|---------|
| Lucide Icons | 0.292+ | Modern, clean icon set |
| Inter Font | Latest | Premium typography |
| Tamagui Themes | Built-in | Light/Dark mode system |

### Development Tools
| Tool | Version | Purpose |
|------|---------|---------|
| Jest | 29.7+ | Unit testing framework |
| Expo Testing Library | Latest | Component testing |
| ESLint | 8.0+ | Code quality |
| Prettier | 3.0+ | Code formatting |

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

### Required
- **Node.js** 16.13 or higher ([Download](https://nodejs.org/))
- **npm** 8.0+ or **yarn** 1.22+ (comes with Node.js)
- **Expo CLI** (`npm install -g expo-cli`)
- **Git** for version control ([Download](https://git-scm.com/))

### Optional but Recommended
- **Xcode** (for iOS development on macOS)
- **Android Studio** (for Android development)
- **Visual Studio Code** with Expo/React Native extensions
- **Appwrite CLI** for backend management

### System Requirements
- **macOS**: 11.0 or later (for iOS development)
- **Windows**: Windows 10 or later
- **Linux**: Ubuntu 18.04 or later
- **Disk Space**: At least 2GB free
- **RAM**: 4GB minimum, 8GB recommended

---

## 🚀 Installation

### Step 1: Clone the Repository

```bash
git clone https://github.com/username/echo-voice-notes.git
cd echo
```

### Step 2: Install Dependencies

```bash
# Using npm
npm install

# Or using yarn
yarn install
```

### Step 3: Install Expo CLI (if not already installed)

```bash
npm install -g expo-cli
```

### Step 4: Set Up Appwrite Backend

```bash
# Install Appwrite CLI
npm install -g appwrite-cli

# Login to Appwrite
appwrite login

# Create a new Appwrite project (or use existing)
appwrite projects create --name "Echo"
```

### Step 5: Create Environment File

```bash
# Copy the example environment file
cp .env.example .env

# Edit .env with your Appwrite credentials
nano .env
```

### Step 6: Install Additional Dependencies

```bash
# Install Appwrite SDK
npm install appwrite react-native-appwrite

# Install audio modules
npm install expo-av @react-native-audio-toolkit/audio

# Install state management
npm install zustand

# Install UI framework
npm install tamagui @tamagui/core
```

### Step 7: Start the Development Server

```bash
# Start Expo development server
npx expo start

# Press 'i' for iOS simulator (macOS only)
# Press 'a' for Android emulator
# Press 'w' for web browser
```

---

## ⚙️ Configuration

### Environment Variables (.env)

Create a `.env` file in the root directory with the following variables:

```env
# Appwrite Configuration
EXPO_PUBLIC_APPWRITE_ENDPOINT=https://your-appwrite-instance.com/v1
EXPO_PUBLIC_APPWRITE_PROJECT_ID=your_project_id_here
EXPO_PUBLIC_APPWRITE_API_KEY=your_api_key_here
EXPO_PUBLIC_APPWRITE_DATABASE_ID=voice_notes_db
EXPO_PUBLIC_APPWRITE_BUCKET_ID=audio_bucket

# Google OAuth (Optional)
EXPO_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com

# Environment
EXPO_PUBLIC_ENV=development
# EXPO_PUBLIC_ENV=production
```

### Appwrite Setup

#### Create Collections

```javascript
// 1. Voice Notes Collection
{
  name: "voice_notes",
  permissions: ["read(\"user:xxx\")", "write(\"user:xxx\")"],
  attributes: [
    { key: "userId", type: "string", required: true },
    { key: "title", type: "string", required: true },
    { key: "description", type: "string", required: false },
    { key: "tags", type: "string", array: true },
    { key: "duration", type: "integer", required: true },
    { key: "audioUrl", type: "string", required: true },
    { key: "fileSize", type: "integer", required: true },
    { key: "waveform", type: "string", required: false },
    { key: "transcription", type: "string", required: false },
    { key: "createdAt", type: "datetime", required: true },
    { key: "updatedAt", type: "datetime", required: true }
  ]
}

// 2. Tags Collection
{
  name: "tags",
  permissions: ["read(\"user:xxx\")", "write(\"user:xxx\")"],
  attributes: [
    { key: "userId", type: "string", required: true },
    { key: "name", type: "string", required: true },
    { key: "color", type: "string", required: false },
    { key: "icon", type: "string", required: false },
    { key: "createdAt", type: "datetime", required: true }
  ]
}

// 3. Users Preferences Collection
{
  name: "user_preferences",
  permissions: ["read(\"user:xxx\")", "write(\"user:xxx\")"],
  attributes: [
    { key: "userId", type: "string", required: true },
    { key: "theme", type: "string", enum: ["light", "dark", "auto"] },
    { key: "language", type: "string", required: false },
    { key: "audioQuality", type: "string", enum: ["low", "medium", "high"] },
    { key: "autoSync", type: "boolean", required: true },
    { key: "notificationsEnabled", type: "boolean", required: true }
  ]
}
```

#### Create Storage Bucket

```bash
# Create an audio bucket with 5GB max file size
appwrite storage create \
  --bucket-id "audio_bucket" \
  --name "Voice Notes Audio" \
  --file-size 5000000
```

---

## 🧱 Project Structure

```
echo/
├── src/
│   ├── components/
│   │   ├── RecordButton.tsx          # Main recording button component
│   │   ├── Player.tsx                 # Audio player with controls
│   │   ├── TagChip.tsx                # Individual tag component
│   │   ├── NoteCard.tsx               # Voice note card
│   │   ├── LoadingSpinner.tsx         # Loading indicator
│   │   ├── EmptyState.tsx             # Empty state UI
│   │   ├── Header.tsx                 # App header
│   │   └── BottomSheet.tsx            # Bottom sheet modal
│   │
│   ├── screens/
│   │   ├── HomeScreen.tsx             # Main dashboard
│   │   ├── RecordScreen.tsx           # Recording interface
│   │   ├── PlaybackScreen.tsx         # Full-screen playback
│   │   ├── TagsScreen.tsx             # Tag management
│   │   ├── SettingsScreen.tsx         # User settings
│   │   ├── AuthScreen.tsx             # Login/Register
│   │   └── OnboardingScreen.tsx       # First-time setup
│   │
│   ├── hooks/
│   │   ├── useAudioRecorder.ts        # Audio recording logic
│   │   ├── useAudioPlayer.ts          # Audio playback logic
│   │   ├── useAppwrite.ts             # Appwrite client setup
│   │   ├── useTheme.ts                # Theme management
│   │   └── useDebounce.ts             # Debounce utility
│   │
│   ├── store/
│   │   ├── useNotesStore.ts           # Notes state management
│   │   ├── useTagsStore.ts            # Tags state management
│   │   ├── useAuthStore.ts            # Authentication state
│   │   └── useUIStore.ts              # UI state management
│   │
│   ├── lib/
│   │   ├── appwrite.ts                # Appwrite client initialization
│   │   ├── audioService.ts            # Audio utilities
│   │   ├── storageService.ts          # Local storage utilities
│   │   ├── validations.ts             # Input validation schemas
│   │   └── constants.ts               # App constants
│   │
│   ├── theme/
│   │   ├── tamagui.config.ts          # Tamagui configuration
│   │   ├── colors.ts                  # Color palette
│   │   ├── typography.ts              # Font configuration
│   │   └── tokens.ts                  # Design tokens
│   │
│   ├── types/
│   │   ├── index.ts                   # TypeScript interfaces
│   │   ├── audio.ts                   # Audio-related types
│   │   └── database.ts                # Database types
│   │
│   └── App.tsx                        # Root component
│
├── __tests__/
│   ├── unit/
│   │   ├── audioRecorder.test.ts
│   │   ├── tagsStore.test.ts
│   │   └── validations.test.ts
│   │
│   ├── integration/
│   │   ├── recordFlow.test.ts
│   │   └── tagManagement.test.ts
│   │
│   └── __mocks__/
│       ├── appwriteMock.ts
│       └── audioMock.ts
│
├── docs/
│   ├── IMPLEMENTATION_FLOW.md         # Development workflow
│   ├── API_REFERENCE.md               # API documentation
│   ├── DEPLOYMENT_GUIDE.md            # Deployment instructions
│   ├── ARCHITECTURE.md                # System architecture
│   └── TROUBLESHOOTING.md             # Common issues
│
├── assets/
│   ├── icons/                         # App icons
│   ├── images/                        # Promotional images
│   └── sounds/                        # UI sound effects
│
├── app.json                           # Expo configuration
├── eas.json                           # EAS build configuration
├── package.json                       # Dependencies
├── tsconfig.json                      # TypeScript configuration
├── .env.example                       # Environment template
├── .gitignore                         # Git ignore rules
├── README.md                          # This file
└── LICENSE                            # MIT License
```

---

## 📊 Database Schema

### Collections Overview

#### 🎙️ voice_notes Collection

Stores all user voice recordings and metadata.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | ✓ | Unique auto-generated ID |
| `userId` | string | ✓ | Reference to user |
| `title` | string | ✓ | Note title (auto-generated or user-defined) |
| `description` | string | ✗ | Optional description |
| `tags` | string[] | ✗ | Array of tag IDs |
| `duration` | integer | ✓ | Recording duration in seconds |
| `audioUrl` | string | ✓ | URL to audio file in storage |
| `fileSize` | integer | ✓ | File size in bytes |
| `waveform` | string | ✗ | Waveform data (JSON) |
| `transcription` | string | ✗ | AI-generated transcription |
| `isPublic` | boolean | ✗ | Sharing status |
| `createdAt` | datetime | ✓ | Creation timestamp |
| `updatedAt` | datetime | ✓ | Last update timestamp |

**Sample Document:**
```json
{
  "$id": "note_123abc",
  "userId": "user_456def",
  "title": "Product Ideas - Q1 2025",
  "description": "Brainstorming session for new features",
  "tags": ["tag_001", "tag_002"],
  "duration": 342,
  "audioUrl": "https://appwrite.io/files/audio_001.wav",
  "fileSize": 5242880,
  "transcription": "Today I want to discuss...",
  "createdAt": "2025-01-15T10:30:00.000Z",
  "updatedAt": "2025-01-15T10:30:00.000Z"
}
```

#### 🏷️ tags Collection

Manages user-created tags for organization.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | ✓ | Unique auto-generated ID |
| `userId` | string | ✓ | Tag owner |
| `name` | string | ✓ | Tag display name |
| `color` | string | ✗ | Hex color code |
| `icon` | string | ✗ | Icon name (Lucide) |
| `noteCount` | integer | ✗ | Number of notes with this tag |
| `createdAt` | datetime | ✓ | Creation timestamp |

**Sample Document:**
```json
{
  "$id": "tag_001",
  "userId": "user_456def",
  "name": "Ideas",
  "color": "#FFD700",
  "icon": "lightbulb",
  "noteCount": 24,
  "createdAt": "2025-01-10T08:00:00.000Z"
}
```

#### 👤 user_preferences Collection

Stores user settings and preferences.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `userId` | string | ✓ | Reference to user |
| `theme` | enum | ✓ | "light" \| "dark" \| "auto" |
| `language` | string | ✗ | Language preference |
| `audioQuality` | enum | ✗ | "low" \| "medium" \| "high" |
| `autoSync` | boolean | ✓ | Auto-sync enabled |
| `notificationsEnabled` | boolean | ✓ | Notifications enabled |
| `recordingFormat` | enum | ✗ | Audio format preference |
| `updatedAt` | datetime | ✓ | Last update timestamp |

---

## 🎨 Design System

### Color Palette

#### Light Theme
```
Background:     #F5F5F5  (Soft Gray)
Card:           #FFFFFF  (Pure White)
Accent (Gold):  #FFD700  (Warm Gold)
Text Primary:   #1F1F1F  (Near Black)
Text Secondary: #6B6B6B  (Medium Gray)
Border:         #E5E5E5  (Light Gray)
Success:        #10B981  (Emerald)
Warning:        #F59E0B  (Amber)
Danger:         #EF4444  (Red)
```

#### Dark Theme
```
Background:     #121212  (Deep Black)
Card:           #1F1F1F  (Dark Gray)
Accent (Gold):  #FFD700  (Warm Gold)
Text Primary:   #FFFFFF  (Pure White)
Text Secondary: #A9A9A9  (Light Gray)
Border:         #2A2A2A  (Medium Dark)
Success:        #10B981  (Emerald)
Warning:        #F59E0B  (Amber)
Danger:         #EF4444  (Red)
```

### Typography

- **Font Family**: Inter, Manrope (fallback)
- **Heading 1**: 32px, 700 weight
- **Heading 2**: 24px, 700 weight
- **Heading 3**: 20px, 600 weight
- **Body**: 16px, 400 weight
- **Small**: 14px, 400 weight
- **Caption**: 12px, 500 weight

### Spacing Scale

```
xs:   4px
sm:   8px
md:   16px
lg:   24px
xl:   32px
2xl:  48px
```

### Border Radius

```
sm:   4px
md:   8px
lg:   16px
full: 9999px
```

### Shadows

```
sm:   0 1px 2px 0 rgba(0, 0, 0, 0.05)
md:   0 4px 6px -1px rgba(0, 0, 0, 0.1)
lg:   0 10px 15px -3px rgba(0, 0, 0, 0.1)
xl:   0 20px 25px -5px rgba(0, 0, 0, 0.1)
```

---

## 🛠️ Development Guide

### Running the App Locally

```bash
# Start the Expo development server
npm start

# Run on iOS simulator (macOS only)
npm run ios

# Run on Android emulator
npm run android

# Run on web browser
npm run web

# Run with specific Expo environment
npm start -- --env-file=.env.development
```

### Code Style & Linting

```bash
# Run ESLint
npm run lint

# Fix ESLint issues automatically
npm run lint:fix

# Format code with Prettier
npm run format

# Check TypeScript
npm run type-check
```

### Creating a New Component

```typescript
// src/components/MyComponent.tsx
import React from 'react';
import { YStack, XStack, Text } from 'tamagui';

interface MyComponentProps {
  title: string;
  onPress?: () => void;
}

export const MyComponent: React.FC<MyComponentProps> = ({ 
  title, 
  onPress 
}) => {
  return (
    <YStack padding="$md" backgroundColor="$card">
      <Text fontSize="$lg" fontWeight="bold">
        {title}
      </Text>
    </YStack>
  );
};

export default MyComponent;
```

### Creating a New Store Hook

```typescript
// src/store/useMyStore.ts
import { create } from 'zustand';

interface MyStoreState {
  value: string;
  setValue: (value: string) => void;
}

export const useMyStore = create<MyStoreState>((set) => ({
  value: '',
  setValue: (value: string) => set({ value }),
}));
```

### Adding API Integration

```typescript
// src/lib/myService.ts
import { useAppwrite } from '../hooks/useAppwrite';

export const myService = {
  async fetchData() {
    const client = useAppwrite();
    const database = client.getDatabase();
    
    const result = await database.listDocuments(
      'database_id',
      'collection_id'
    );
    
    return result.documents;
  },
};
```

---

## 🔌 API Integration

### Authentication Flow

```typescript
// Login with email
const { account } = useAppwrite();

await account.createEmailPasswordSession(email, password);

// Login with Google
const oauth2Session = await account.createOAuth2Session(
  'google',
  'https://echo-app.com/callback'
);

// Get current user
const user = await account.get();

// Logout
await account.deleteSession('current');
```

### Working with Notes

```typescript
import { useNotesStore } from '../store/useNotesStore';

// Get all notes
const { notes } = useNotesStore();

// Create a new note
const createNote = async (title: string, audioUrl: string) => {
  const { database } = useAppwrite();
  
  const note = await database.createDocument(
    'database_id',
    'voice_notes',
    ID.unique(),
    {
      userId: currentUser.id,
      title,
      audioUrl,
      duration: 0,
      createdAt: new Date().toISOString(),
    }
  );
  
  return note;
};

// Update a note
const updateNote = async (noteId: string, updates: Partial<Note>) => {
  const { database } = useAppwrite();
  
  return await database.updateDocument(
    'database_id',
    'voice_notes',
    noteId,
    updates
  );
};

// Delete a note
const deleteNote = async (noteId: string) => {
  const { database } = useAppwrite();
  
  return await database.deleteDocument(
    'database_id',
    'voice_notes',
    noteId
  );
};
```

---

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test -- RecordButton.test.tsx
```

### Unit Test Example

```typescript
// __tests__/unit/audioRecorder.test.ts
import { renderHook, act } from '@testing-library/react-native';
import { useAudioRecorder } from '../../src/hooks/useAudioRecorder';

describe('useAudioRecorder', () => {
  it('should start recording', async () => {
    const { result } = renderHook(() => useAudioRecorder());

    await act(async () => {
      await result.current.startRecording();
    });

    expect(result.current.isRecording).toBe(true);
  });

  it('should stop recording', async () => {
    const { result } = renderHook(() => useAudioRecorder());

    await act(async () => {
      await result.current.startRecording();
      await result.current.stopRecording();
    });

    expect(result.current.isRecording).toBe(false);
  });
});
```

### Integration Test Example

```typescript
// __tests__/integration/recordFlow.test.ts
describe('Recording Flow', () => {
  it('should complete full recording and save flow', async () => {
    // Setup
    const { getByTestId } = render(<RecordScreen />);
    const recordButton = getByTestId('record-button');

    // Record
    fireEvent.press(recordButton);
    await waitFor(() => expect(recordButton).toHaveTestID('stop-button'));

    // Stop and save
    fireEvent.press(recordButton);
    await waitFor(() => {
      expect(getByTestId('save-button')).toBeTruthy();
    });
  });
});
```

---

## 🚀 Deployment

### Building for iOS (macOS only)

```bash
# Generate iOS build with EAS
eas build --platform ios

# Run on physical device
eas build --platform ios --device
```

### Building for Android

```bash
# Generate Android APK
eas build --platform android

# Generate Android AAB (for Google Play)
eas build --platform android --release
```

### Publishing to App Stores

#### App Store (iOS)

```bash
# Prerequisites: Apple Developer Account
# Create an App ID in Apple Developer Console

# Build and submit
eas build --platform ios
eas submit --platform ios
```

#### Google Play (Android)

```bash
# Prerequisites: Google Play Developer Account
# Create an app in Google Play Console

# Build and submit
eas build --platform android --release
eas submit --platform android
```

### Continuous Integration/Deployment

The project includes CI/CD configuration for automatic builds:

```yaml
# Example GitHub Actions workflow (.github/workflows/build.yml)
name: Build and Deploy

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run lint
      - run: npm test
      - run: eas build --platform android
```

---

## 🐛 Troubleshooting

### Common Issues

#### Audio Permission Denied
```
Error: Audio permissions not granted

Solution:
1. Check app permissions in device settings
2. Ensure RECORD_AUDIO permission is in app.json
3. Request permissions explicitly in code:

import * as Permissions from 'expo-permissions';

const { status } = await Permissions.askAsync(Permissions.AUDIO_RECORDING);
```

#### Appwrite Connection Failed
```
Error: Failed to connect to Appwrite

Solution:
1. Verify EXPO_PUBLIC_APPWRITE_ENDPOINT is correct
2. Check internet connection
3. Verify Appwrite server is running
4. Check CORS settings in Appwrite
```

#### Build Fails on EAS

```bash
# Clear cache and rebuild
eas build --platform android --clear-cache

# Or use local build
eas build --platform android --local
```

#### Notes Not Syncing

```
Solution:
1. Check network connection
2. Verify Appwrite credentials
3. Check database permissions
4. Review Appwrite logs
5. Clear app cache: Settings → Apps → Echo → Storage → Clear Cache
```

---

## 🤝 Contributing

We welcome contributions from the community! Here's how to get started:

### Development Setup

```bash
1. Fork the repository
2. Clone your fork: git clone https://github.com/YOUR_USERNAME/echo.git
3. Create a feature branch: git checkout -b feature/amazing-feature
4. Install dependencies: npm install
5. Make your changes
6. Commit: git commit -m 'Add amazing feature'
7. Push: git push origin feature/amazing-feature
8. Open a Pull Request
```

### Code Guidelines

- Follow the existing code style
- Use TypeScript for type safety
- Write tests for new features
- Update documentation as needed
- Add meaningful commit messages

### Reporting Bugs

Please use GitHub Issues with the following template:

```markdown
**Describe the bug:**
[Clear description]

**Steps to reproduce:**
1. ...
2. ...

**Expected behavior:**
[What should happen]

**Actual behavior:**
[What actually happens]

**Environment:**
- Device: [e.g., iPhone 14]
- OS: [e.g., iOS 17]
- App Version: [e.g., 1.0.0]
```

---

## 📋????