import { useEffect } from 'react';
import { Stack } from 'expo-router';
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
              <Stack
                screenOptions={{
                  headerShown: false,
                  contentStyle: { backgroundColor: colors.ground },
                }}
              />
            </ProgressProvider>
          </ProfileProvider>
        </ContentProvider>
      </LanguageProvider>
    </SafeAreaProvider>
  );
}
