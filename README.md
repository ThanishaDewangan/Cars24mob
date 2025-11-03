## Customer Search (Config-Driven) - React Native (Expo + TypeScript)

### Stack
- React Native (Expo) + TypeScript
- UI: react-native-paper
- Navigation: @react-navigation/native (+ native-stack)
- Mock API: JSON Server (`db.json`)

### Why React Native + Expo
- Fast setup and iteration without native build complexity
- Cross-platform with minimal config
- Keeps dependencies minimal for the assignment’s scope

### Configuration-Driven Approach
Search fields are defined in `src/config/searchConfig.ts`. The `FormRenderer` and `FieldRenderer` render form fields purely from configuration. To add a new search field, update only the config:

```ts
export const searchConfig = {
  ...,
  secureId: {
    type: 'text',
    label: 'Secure ID',
    placeholder: 'Enter secure ID',
    renderOrder: 4
  }
};
```

No component code changes are needed.

### Setup

1) Install dependencies
```
npm install
```

2) Start JSON Server (port 3001)
```
npx json-server --watch db.json --port 3001
```

3) Run app
- Start development server:
```
npm run start
```
- Android:
```
npm run android
```
- iOS:
```
npm run ios
```

Notes:
- API base URL auto-selects:
  - Android Emulator: `http://10.0.2.2:3001`
  - iOS Simulator/others: `http://localhost:3001`
- Physical device: update `src/utils/api.ts` baseURL to your machine IP or use a tunneling tool.

### Features
- Search by First Name, Last Name, Date of Birth (config-driven)
- Results list with name, DOB, primary phone/email
- Pull-to-refresh, loading/empty states
- Detail screen with basic info, addresses, phones (primary highlighted), emails (primary highlighted)
- Keyboard handling via `KeyboardAvoidingView`

### Time Spent
- ~5-6 hours total

### Trade-offs
- DOB uses a text input (YYYY-MM-DD) to avoid extra date-picker deps
- JSON Server string filtering uses `_like` for name fields; can be extended


