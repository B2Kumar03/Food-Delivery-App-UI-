export const linking = {
  prefixes: ['foodapp://'],
  config: {
    screens: {
      Auth: {
        screens: {
          Onboarding: 'onboarding',
          Login: 'login',
        },
      },
      MainTabs: {
        screens: {
          Home: {
            screens: {
              HomeMain: 'home',
              RestaurantDetail: 'restaurant/:id',
              Cart: 'cart',
            },
          },
          Search: 'search',
          Orders: 'orders',
          Profile: {
            screens: {
              ProfileMain: 'profile',
              Settings: 'settings',
              Help: 'help',
            },
          },
        },
      },
      OrderTracking: 'track/:orderId',
    },
  },
};

/*
 * Deep link examples:
 *   foodapp://restaurant/1   → opens Flame & Feast detail
 *   foodapp://cart           → opens cart
 *   foodapp://orders         → opens orders
 *   foodapp://track/ORD-2841 → opens order tracking
 *   foodapp://profile        → opens profile
 */
