# DOCS

## 1. Getting Started

### Prerequisites
- Node.js LTS (Node 24.x recommended)
- npm (bundled with Node)
- Expo CLI via `npx` (no global `expo-cli` required)
- Xcode + Xcode Command Line Tools for iOS
- Android Studio + Android SDK + emulator for Android

### Install and run
```bash
git clone <your-repo-url>
cd my-app
npm install
npx expo start
```

### Run targets
```bash
npm run ios
npm run android
npm run web
```

### Physical devices
- Install Expo Go on iOS/Android.
- Run `npx expo start` and scan the QR code.

### Environment variables
- Use `.env` files for runtime values.
- For Expo public vars, prefix with `EXPO_PUBLIC_`.
- Example:
```bash
EXPO_PUBLIC_API_BASE_URL=https://api.example.com
```

## 2. Project Architecture
- `app/`: file-based routes and navigators (Expo Router).
- `components/ui`: primitive, reusable UI building blocks.
- `components/layout`: layout primitives like `Container` and `Spacer`.
- `components/examples`: composed examples built from primitives.
- `hooks`: reusable hooks (`useApi`, `useColorScheme`).
- `lib`: API client, constants, storage, theme context.
- `stores`: Zustand state slices/stores.
- `types`: shared TypeScript types.
- `assets`: static images/fonts.

Routing uses Expo Router, where file and folder names become route paths.

State strategy:
- Zustand for app/client state (theme, onboarding, local user state).
- TanStack Query for server/cache state.

Component layering:
- Base UI (`components/ui`) -> composed widgets (`components/examples`) -> screens (`app/**`).

## 3. Adding New Features
- New screen/route: add a new file under `app/` (e.g. `app/settings.tsx`).
- New tab: add screen in `app/(tabs)` and register in `app/(tabs)/_layout.tsx`.
- New reusable component: add to `components/ui` or `components/layout`.
- New API endpoint/hook: add endpoint call in `lib/api.ts` usage, expose query/mutation hook in `hooks/`.
- New Zustand slice: extend `stores/useAppStore.ts` or split into another store file.
- New stack/group: create a route group folder like `app/(auth)/` and add its `_layout.tsx`.

## 4. Working with Components
- Naming: `PascalCase.tsx` for components and hooks as `useSomething.ts`.
- Base components:
  - `Button`: variants, sizes, loading/disabled states.
  - `Text`: themed variants (`h1`, `h2`, `body`, `caption`).
  - `Card`: rounded surface container.
  - `Input`: label + error + focus states.
- Compose base components into higher-level components in `components/examples`.
- Keep prop interfaces explicit and typed.
- For animations, prefer `react-native-reanimated` worklets and shared values for smooth native performance.

## 5. Styling Guide
- Theming: `lib/constants.ts` holds light/dark palettes; `lib/theme-context.tsx` resolves and provides active colors.
- Use spacing/color constants instead of hardcoded values.
- Prefer `StyleSheet.create` and small, composable style objects.
- Platform-specific styles: use `Platform.OS` or `Platform.select` when behavior differs by platform.

## 6. Data Fetching & State Management
- TanStack Query: use `useQuery`/`useMutation`, invalidate caches with `queryClient.invalidateQueries`.
- API client: `lib/api.ts` exports Axios instance and interceptors.
- Auth headers/token refresh:
  - Add token injection in request interceptor.
  - Add refresh/retry flow in response interceptor for 401s.
- Zustand patterns:
  - Keep actions in-store.
  - Store only client concerns; keep server data in TanStack Query.
- Choosing state:
  - Local component state: temporary UI state.
  - Zustand: cross-screen client state.
  - TanStack Query: remote data and cache lifecycle.

## 7. Updating Dependencies
- Update Expo SDK:
```bash
npx expo install expo@latest
```
- Update individual packages with Expo-compatible versions:
```bash
npx expo install <package>@latest
```
- Check compatibility/health:
```bash
npx expo-doctor
```
- After upgrades, review changelogs and run `npm run lint` + `npm run typecheck`.
- Use `npx expo install` for Expo-managed/native deps; use `npm install` for pure JS deps.

## 8. Building & Deploying
- Install EAS CLI:
```bash
npm install -g eas-cli
```
- Configure project:
```bash
eas login
eas build:configure
```
- Build iOS/Android:
```bash
eas build --platform ios
eas build --platform android
```
- Submit:
```bash
eas submit --platform ios
eas submit --platform android
```
- OTA updates:
```bash
eas update --branch production --message "Update message"
```
- Signing:
  - iOS: manage certificates/profiles in Apple Developer account.
  - Android: manage keystore for Play signing.
- Use separate profiles in `eas.json` for `development`, `preview`, and `production`.

## 9. Debugging & Testing
- Expo DevTools: launched from `npx expo start`.
- Use React Native Debugger/Flipper for inspection and debugging.
- Inspect network requests in DevTools and Axios interceptors.
- Add Jest + React Native Testing Library:
```bash
npm install -D jest jest-expo @testing-library/react-native
```
- Common issues:
  - Metro cache: `npx expo start -c`
  - Native dependency mismatch: `npx expo-doctor`
  - Type drift: run `npm run typecheck`

## 10. Common Recipes
- Push notifications: add `expo-notifications`.
- Authentication flow: add `(auth)` route group + secure token storage.
- Deep linking: configure scheme and route mappings in `app.json`.
- Persistence: use `@react-native-async-storage/async-storage` or `expo-secure-store` for secrets.
- Camera/image picker: add `expo-camera` and `expo-image-picker`.
- Maps: add `react-native-maps` with platform-specific setup.
- Platform-specific code: use `.ios.tsx` / `.android.tsx` files where needed.
