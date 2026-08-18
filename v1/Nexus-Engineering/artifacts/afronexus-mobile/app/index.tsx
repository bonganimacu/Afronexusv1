import { Redirect, type Href } from 'expo-router';
import { useAuth } from '@clerk/expo';

export default function Index() {
  const { isSignedIn } = useAuth();
  return <Redirect href={(isSignedIn ? '/(tabs)' : '/(auth)/sign-in') as Href} />;
}