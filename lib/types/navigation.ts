export type RootStackParamList = {
    "/client/messaging/[id]": { id: string }; // Dynamic route for client messaging
    "/case-manager/messaging/[id]": { id: string }; // Dynamic route for case manager messaging
    "/client/incident": undefined; // Static route for incident
    Home: undefined; // Static route for home screen
  };