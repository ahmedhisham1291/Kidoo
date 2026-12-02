import { router } from 'expo-router';

/** Back if there is history (normal navigation), otherwise home (deep link or reload). */
export function goBackOrHome(): void {
  if (router.canGoBack()) router.back();
  else router.replace('/');
}
