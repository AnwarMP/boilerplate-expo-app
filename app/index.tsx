import { Redirect } from 'expo-router';

// Redirect root path to the tab navigator group.
export default function Index() {
  return <Redirect href="/(tabs)" />;
}
