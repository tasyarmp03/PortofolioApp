import { Redirect } from 'expo-router';

/**
 * Root index — immediately redirect to splash screen on app launch.
 */
export default function RootIndex() {
  return <Redirect href={'/login' as any} />;
}
