import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';

import AuthScreen from './screens/AuthScreen';
import HomeScreen from './screens/HomeScreen';
import ComposeScreen from './screens/ComposeScreen';
import MeditationScreen from './screens/MeditationScreen';
import DiaryScreenA from './screens/DiaryScreena';
import DiaryNote from './screens/Diarynote';
import AiScreen from './screens/AiScreen';
import MePage from './screens/MePage';
import MeditateScreen from './screens/Meditation';

const Stack = createNativeStackNavigator();

export default function App() {
  const [fontsLoaded] = useFonts({
    'google-san': require('./assets/My_fonts/GoogleSansFlex_24pt-Medium.ttf'),
  });

  if (!fontsLoaded) return null; // ✅ important

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Stack.Navigator
          initialRouteName="Auth"
          screenOptions={{ headerShown: false, animation: 'fade' }}
        >
          <Stack.Screen name="Auth" component={AuthScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Compose" component={ComposeScreen} options={{ animation: 'slide_from_bottom' }} />
          <Stack.Screen name="Explore" component={MeditationScreen} options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="Moments" component={DiaryScreenA} options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="DiaryNote" component={DiaryNote} options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="AIScreen" component={AiScreen} options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="MePage" component={MePage} options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="Meditate" component={MeditateScreen} options={{ animation: 'slide_from_bottom' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}