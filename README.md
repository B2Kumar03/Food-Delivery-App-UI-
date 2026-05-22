# SnapEats — Food Delivery App (React Native + Expo)

A complete **Food Delivery App UI** built with **Expo** and **React Navigation**. The focus of this project is not only screen design, but the full navigation architecture: nested navigators, screen params, conditional auth flow, deep linking, drawer navigation, and smooth programmatic navigation.

---

## Submission Links

| Item | Link |
|------|------|
| **GitHub Repository** | [https://github.com/B2Kumar03/SnapEats](https://github.com/B2Kumar03/SnapEats) *(update if your repo URL differs)* |
| **2-Minute Demo Video** | [Watch Demo on GitHub](https://github.com/B2Kumar03/project_Image/blob/main/WhatsApp%20Video%202026-05-22%20at%2010.46.54%20PM.mp4) |
| **Navigation Diagram (TLDraw)** | [Add your TLDraw diagram link here](https://tldraw.com) |

### Demo Video Coverage

The demo video demonstrates:

- Login / auth flow (mock credentials)
- Onboarding → Login → Home flow
- Bottom tabs (Home, Search, Orders, Profile)
- Restaurant Detail navigation with **params** (name, cuisine, menu, prices)
- Cart navigation from Restaurant Detail
- Drawer opened from Profile (avatar, name, menu items)
- **Orders tab badge** when cart has items
- Deep link opening Restaurant Detail (`foodapp://restaurant/1`)
- App reload with **persisted auth** (AsyncStorage)

---

## Project Overview

**SnapEats** is a dark-themed food delivery app that practices all major React Navigation patterns in one cohesive flow:

- **Stack Navigator** for onboarding, auth, home stack, and modals
- **Bottom Tab Navigator** for main app sections
- **Drawer Navigator** nested inside the Profile tab
- **Conditional navigation** based on authentication state
- **Deep linking** via the `foodapp://` URL scheme
- **Programmatic navigation** using `navigate`, `goBack`, `replace`, and auth-driven stack reset

Mock data is used for restaurants, menus, orders, and user profile. No real backend is required.

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [Expo](https://expo.dev) ~54 | Project tooling, dev server, Expo Go |
| [React Native](https://reactnative.dev) 0.81 | Mobile UI framework |
| [React Navigation](https://reactnavigation.org) 7 | Stack, tabs, drawer, linking |
| `@react-navigation/stack` | Auth & Home stacks |
| `@react-navigation/bottom-tabs` | Main tab bar |
| `@react-navigation/drawer` | Profile drawer |
| `react-native-reanimated` + `react-native-worklets` | Animations & gestures |
| `react-native-gesture-handler` | Swipe / drawer gestures |
| `@react-native-async-storage/async-storage` | Persist mock auth |
| `@expo/vector-icons` (Ionicons) | Tab & UI icons |
| `expo-linear-gradient` | Onboarding & hero gradients |

---

## How to Run Locally

### Prerequisites

- Node.js 18+
- npm or yarn
- [Expo Go](https://expo.dev/go) on your phone (latest version for SDK 54), or Android Studio / Xcode emulator

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/B2Kumar03/SnapEats.git
cd SnapEats

# 2. Install dependencies
npm install

# 3. Start Expo (clear cache if you see Reanimated errors)
npx expo start --clear
```

Then:

- Press **`a`** for Android emulator, or
- Scan the **QR code** with **Expo Go** (same Wi‑Fi network)

### Test Deep Link (Android)

```bash
adb shell am start -a android.intent.action.VIEW -d "foodapp://restaurant/1"
```

### Mock Login

Any email/password works. Example: `rahul@example.com` / `password123`

---

## Navigation Structure

### Text Diagram

```
App (NavigationContainer + linking)
│
└── RootNavigator (Stack) — auth gate
    │
    ├── [Logged OUT] AuthNavigator (Stack)
    │   ├── OnboardingScreen     → Get Started → replace('Login')
    │   └── LoginScreen          → login() → shows MainTabs
    │
    └── [Logged IN] MainTabs (BottomTabNavigator)
        │
        ├── Tab: Home → HomeStackNavigator (Stack)
        │   ├── HomeMain              (restaurant list)
        │   ├── RestaurantDetail      (params: restaurant) [tab bar hidden]
        │   └── Cart                  (modal) [tab bar hidden]
        │
        ├── Tab: Search               (Discover / search UI)
        ├── Tab: Orders               (history + badge when cart non-empty)
        │
        └── Tab: Profile → ProfileDrawerNavigator (Drawer, right side)
            ├── ProfileMain
            ├── DrawerOrders   (My Orders)
            ├── Settings
            └── Help

        └── OrderTracking (Root modal — slide up from Orders)
```

### Mermaid Diagram

```mermaid
flowchart TB
  subgraph Auth["Auth Stack (logged out)"]
    OB[Onboarding]
    LG[Login]
    OB -->|replace| LG
  end

  subgraph Main["Main App (logged in)"]
    subgraph Tabs["Bottom Tabs"]
      subgraph HomeStack["Home Stack"]
        HM[Home]
        RD[Restaurant Detail]
        CT[Cart]
        HM -->|navigate + params| RD
        RD -->|navigate| CT
        RD -->|goBack| HM
      end
      SR[Search]
      OR[Orders + Badge]
      subgraph Drawer["Profile Drawer"]
        PR[Profile]
        DO[My Orders]
        ST[Settings]
        HP[Help]
      end
    end
    OT[Order Tracking Modal]
    OR --> OT
  end

  LG -->|login + persist| Tabs
  PR -->|logout clears user| Auth
  DL["foodapp://restaurant/:id"] --> RD
```

### TLDraw

Create your navigation diagram in [TLDraw](https://tldraw.com) and paste the share link in the **Submission Links** table above.

---

## Assignment Requirements Mapping

| Requirement | Implementation |
|-------------|----------------|
| Expo + React Navigation setup | `App.js`, `app.json`, navigators under `src/navigation/` |
| Onboarding + Get Started | `OnboardingScreen.js` → `navigation.replace('Login')` |
| Stack: Onboarding → Home → Detail → Cart | Auth stack + `HomeStackNavigator` |
| Params (name, price) to Detail | `navigation.navigate('RestaurantDetail', { restaurant })` |
| Custom stack header | Themed stack options; Detail uses custom in-screen header |
| Bottom tabs + vector icons | `BottomTabNavigator.js` with Ionicons |
| Orders badge | Badge on Orders tab when `totalItems > 0` |
| Restaurant stack in Home tab | `HomeStackNavigator` nested in Home tab |
| Hide tab bar on Detail & Cart | `tabBarStyle: { display: 'none' }` on stack screens |
| Drawer from Profile | `ProfileDrawerNavigator` + `CustomDrawerContent` |
| Drawer items + avatar | My Orders, Settings, Help, Logout + user name/avatar |
| Conditional auth | `RootNavigator` switches Auth vs MainTabs by `user` |
| Persist auth | `AsyncStorage` key `@snapeats_user` in `AuthContext` |
| Screen transitions | Stack interpolators, modal Cart, slide-up OrderTracking |
| Deep link `foodapp://restaurant/123` | `linking.js` → `restaurant/:id` |
| `navigate` | Home → Detail, Detail → Cart, tabs, drawer |
| `goBack` | Detail & Cart back buttons |
| `replace` | Onboarding → Login; Cart → OrderTracking |
| Auth reset after logout | `logout()` clears user; root re-renders Auth stack |

---

## Deep Linking Setup

### Scheme

Configured in `app.json`:

```json
"scheme": "foodapp"
```

### Config (`src/navigation/linking.js`)

```javascript
prefixes: ['foodapp://'],
screens: {
  MainTabs → Home → RestaurantDetail: 'restaurant/:id',
  MainTabs → Home → Cart: 'cart',
  MainTabs → Orders: 'orders',
  MainTabs → Search: 'search',
  MainTabs → Profile → ProfileMain: 'profile',
  OrderTracking: 'track/:orderId',
}
```

### Supported URLs

| Deep Link | Opens |
|-----------|--------|
| `foodapp://restaurant/1` | Restaurant Detail (id `1`) |
| `foodapp://restaurant/123` | Restaurant Detail (id `123`) |
| `foodapp://cart` | Cart screen |
| `foodapp://orders` | Orders tab |
| `foodapp://search` | Search tab |
| `foodapp://profile` | Profile screen |
| `foodapp://track/ORD-2841` | Order tracking modal |

The app resolves restaurant `id` from `appData.js` and passes the full `restaurant` object to `RestaurantDetail`.

---

## Programmatic Navigation Examples

| Method | Where Used |
|--------|------------|
| `navigate('RestaurantDetail', { restaurant })` | `HomeScreen` — passes name, image, cuisine, prices |
| `navigate('Cart')` | `RestaurantDetailScreen`, header cart icon |
| `goBack()` | `RestaurantDetailScreen`, `CartScreen` |
| `replace('Login')` | `OnboardingScreen` — prevents back to onboarding |
| `replace('OrderTracking', { order })` | `CartScreen` — after placing order |
| Logout → Auth stack | `logout()` in `AuthContext` clears user; `RootNavigator` shows Auth |

---

## Screenshots

Add screenshots of key flows here after running the app:

| Screen | Description |
|--------|-------------|
| Onboarding | Hero + Get Started |
| Login | Mock auth form |
| Home | Restaurant list + categories |
| Restaurant Detail | Menu + add to cart |
| Cart | Bill summary + place order |
| Search | Discover + cuisine browse |
| Orders | History + live order card |
| Profile + Drawer | Avatar, name, drawer items |

---

## Project Structure

```
SnapEats/
├── App.js                    # Providers + NavigationContainer
├── app.json                  # Expo config, scheme: foodapp
├── babel.config.js           # Reanimated / Worklets plugin
├── metro.config.js           # Metro bundler config
├── index.js                  # Entry + gesture/reanimated imports
│
└── src/
    ├── context/
    │   ├── AuthContext.js    # Login, logout, AsyncStorage
    │   └── CartContext.js    # Cart + orders + badge count
    ├── data/
    │   ├── theme.js          # Colors, radius, shadows
    │   └── appData.js        # Restaurants, menu, orders
    ├── components/
    │   ├── UI.js
    │   ├── RestaurantCard.js
    │   └── CustomDrawerContent.js
    ├── navigation/
    │   ├── RootNavigator.js
    │   ├── AuthNavigator.js
    │   ├── HomeStackNavigator.js
    │   ├── BottomTabNavigator.js
    │   ├── ProfileDrawerNavigator.js
    │   └── linking.js
    └── screens/
        ├── Onboarding/
        ├── Auth/
        ├── Home/
        ├── Restaurant/
        ├── Cart/
        ├── Search/
        ├── Orders/
        ├── Profile/
        └── OrderTracking/
```

---

## Assumptions

1. **Mock authentication** — Any email/password logs in a fixed demo user (`Rahul Sharma`). No API or token validation.
2. **Mock data** — Restaurants, menus, and orders are static in `appData.js`.
3. **Expo Go** — The app targets Expo Go for development; native modules match Expo SDK 54 (including `react-native-worklets`).
4. **Deep link IDs** — `restaurant/:id` maps to restaurant records by `id` in mock data (e.g. `1`, `2`, `3`).
5. **Tab bar hiding** — Implemented via stack screen options; custom tab bar may require parent `setOptions` on some devices.
6. **Logout** — Clearing auth state re-mounts the Auth stack (equivalent to a navigation reset without storing stale routes).
7. **TLDraw link** — Add your own shared TLDraw URL in the submission table before final submission.

---

## Design System

- **Primary:** `#F17016` (SnapEats Orange)
- **Background:** `#0F0F0F`
- **Surface:** `#1A1A1A`
- **Text:** `#F5F5F5` / `#A0A0A0` / `#555555`

---

## License

This project was created as an academic / assignment submission for React Navigation practice.
