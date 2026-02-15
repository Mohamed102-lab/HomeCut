# Hajjam (HomeCut)

A mobile marketplace application connecting clients with mobile barbers for home services.

## Features
- **Client**: Find nearby barbers, view profiles, book appointments.
- **Barber**: Manage profile, view bookings (Mocked for v1).
- **Authentication**: Phone number verification (UI implemented).
- **Location**: Interactive map to find barbers.

## Tech Stack
- **Framework**: React Native with Expo (SDK 54)
- **Language**: TypeScript
- **Styling**: NativeWind (Tailwind CSS)
- **Navigation**: Expo Router v6
- **Architecture**: Feature-based folder structure

## Setup & Run

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run the App**
   ```bash
   npm run android  # For Android Emulator or Device
   npm run ios      # For iOS Simulator (Mac only)
   ```

3. **Mock Data**
    The app currently uses mock data defined in `src/data/mock.ts`. The service layer `src/services/BarberService.ts` abstracts this for future Firebase integration.

## Project Structure
- `src/app`: Application routes (Expo Router).
- `src/components`: Reusable UI components.
- `src/features`: Feature-specific logic.
- `src/services`: Data services (API/Mock).
- `src/store`: State management.

## Environment 
- Requires Node.js and npm/yarn.
- Recommend using Expo Go on a physical device for testing.
