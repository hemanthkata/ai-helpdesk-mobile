# AI Helpdesk Mobile App

React Native + Expo mobile application for the AI Helpdesk platform.

## Features

- 🔐 JWT authentication (login/register)
- 🎫 Ticket management (list, view, create)
- 💬 Real-time messaging with omnichannel support
- 📊 AI-powered suggestions and categorization
- 📱 Cross-platform (iOS/Android) with Expo
- 🔄 WebSocket support for real-time updates

## Tech Stack

- **React Native** 0.74.0 - Cross-platform mobile framework
- **Expo** 51.0.0 - Development framework and deployment platform
- **TypeScript** - Type-safe development
- **React Navigation** 6.0+ - Navigation framework
- **Axios** - HTTP client for API communication
- **Jotai** - State management (optional)

## Setup

### Prerequisites

- Node.js 18+ and npm/yarn
- Expo CLI: `npm install -g expo-cli`
- Mobile device or emulator (Android/iOS)

### Installation

```bash
cd ai-helpdesk-mobile
npm install
# or
yarn install
```

### Configuration

1. Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

2. Update the API base URL in `.env.local`:
```env
EXPO_PUBLIC_API_BASE_URL=http://your-backend-url/api/v1
```

## Running the App

### Development

```bash
# Start Expo development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web
```

### Building

```bash
# For production
expo build:ios
expo build:android
```

## Project Structure

```
src/
├── context/           # Auth and global state
├── screens/           # App screens
│   ├── auth/         # Login/Register screens
│   ├── tickets/      # Ticket views
│   ├── inbox/        # Messages
│   └── profile/      # User profile
├── services/         # API and external services
├── components/       # Reusable components (future)
└── hooks/           # Custom hooks (future)
```

## API Integration

The app connects to the FastAPI backend at `EXPO_PUBLIC_API_BASE_URL`. 

### Key Endpoints Used

- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/register` - User registration
- `GET /api/v1/tickets` - Get tickets list
- `GET /api/v1/tickets/{id}` - Get ticket details
- `POST /api/v1/messages/tickets/{id}/messages` - Add message
- `POST /api/v1/ai/categorize` - Categorize ticket
- `POST /api/v1/ai/suggest` - Get AI suggestion

## WebSocket Integration (Future)

Real-time updates will use WebSocket connections:
- `WS /ws/tickets` - Ticket updates
- `WS /ws/notifications` - Push notifications

## Authentication

The app uses JWT tokens stored securely with `expo-secure-store`. Tokens are automatically:
- Loaded on app startup
- Attached to all API requests
- Cleared on logout

## Testing

```bash
npm test
```

## Debugging

- Use React Native Debugger for advanced debugging
- Enable Redux DevTools if using state management
- Use Expo CLI logs: `expo logs`

## Deployment

### iOS (TestFlight)
```bash
eas build --platform ios --auto-submit
```

### Android (Google Play)
```bash
eas build --platform android --auto-submit
```

## Contributing

1. Follow React Native best practices
2. Use TypeScript for type safety
3. Keep screens focused and component-driven
4. Test on both iOS and Android before committing

## Troubleshooting

### API Connection Issues
- Verify `EXPO_PUBLIC_API_BASE_URL` is correct
- Check backend is running and accessible
- For local development, use your machine's IP address instead of `localhost`

### Build Issues
- Clear cache: `expo start --clear`
- Reinstall dependencies: `rm -rf node_modules && npm install`

## Next Steps

- [ ] Implement real-time WebSocket updates
- [ ] Add push notifications
- [ ] Implement offline support with local caching
- [ ] Add image upload for ticket attachments
- [ ] Improve UI with custom components library
- [ ] Add biometric authentication (Face ID/Touch ID)
- [ ] Implement ticket filtering and search
- [ ] Add theme support (light/dark mode)

## License

Proprietary - AI Helpdesk Platform
