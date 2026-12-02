import { useEffect } from 'react';
import { Stack, router, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Baloo2_600SemiBold, Baloo2_800ExtraBold, useFonts } from '@expo-google-fonts/baloo-2';
import { Nunito_700Bold, Nunito_800ExtraBold } from '@expo-google-fonts/nunito';
import {
  BalooBhaijaan2_600SemiBold,
  BalooBhaijaan2_700Bold,
  BalooBhaijaan2_800ExtraBold,
} from '@expo-google-fonts/baloo-bhaijaan-2';
import { colors } from '@fanoos/ui';
import { ContentProvider } from '../src/data/ContentProvider';
import { ProfileProvider } from '../src/data/ProfileProvider';
import { ProgressProvider } from '../src/data/ProgressProvider';
import { ScreenTimeProvider, useScreenTime } from '../src/data/ScreenTimeProvider';
import { LanguageProvider } from '../src/i18n/LanguageProvider';
import { useRemoteNavigation } from '../src/tv/useRemoteNavigation';

SplashScreen.preventAutoHideAsync().catch(() => undefined);

export default function RootLayout() {
  useRemoteNavigation();
  const [loaded, error] = useFonts({
    Baloo2_600SemiBold,
    Baloo2_800ExtraBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
    BalooBhaijaan2_600SemiBold,
    BalooBhaijaan2_700Bold,
    BalooBhaijaan2_800ExtraBold,
  });
  // If fonts fail to load, continue with system fonts rather than blocking the child on a splash.
  const ready = loaded || error !== null;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync().catch(() => undefined);
  }, [ready]);

  if (!ready) return null;

  return (
    <SafeAreaProvider>
      <LanguageProvider>
        <ContentProvider>
          <ProfileProvider>
            <ProgressProvider>
              <StatusBar style="dark" />
              <ScreenTimeProvider>
                <Stack
                  screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: colors.ground },
                  }}
                />
                <TimeUpGuard />
              </ScreenTimeProvider>
            </ProgressProvider>
          </ProfileProvider>
        </ContentProvider>
      </LanguageProvider>
    </SafeAreaProvider>
  );
}

/**
 * When today's time is used up, leaves any lesson or section (so videos and games stop). The
 * home screen then shows the break screen in place of the tiles. Parent settings stay reachable.
 */
function TimeUpGuard() {
  const { timeUp } = useScreenTime();
  const path = usePathname();
  useEffect(() => {
    if (timeUp && path !== '/' && path !== '/parents' && path !== '/welcome') router.replace('/');
  }, [timeUp, path]);
  return null;
}
