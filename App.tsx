import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { BottomNavigation, PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ActivitiesProvider } from './src/ActivitiesContext';
import { MonthlyScreen } from './src/screens/MonthlyScreen';
import { TodayScreen } from './src/screens/TodayScreen';
import { theme } from './src/theme';

const routes = [
  { key: 'today', title: 'Hari ini', focusedIcon: 'format-list-bulleted' },
  { key: 'monthly', title: 'Bulanan', focusedIcon: 'chart-bar' },
];

const renderScene = BottomNavigation.SceneMap({
  today: TodayScreen,
  monthly: MonthlyScreen,
});

export default function App() {
  const [index, setIndex] = useState(0);

  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <ActivitiesProvider>
          <BottomNavigation navigationState={{ index, routes }} onIndexChange={setIndex} renderScene={renderScene} />
          <StatusBar style="dark" />
        </ActivitiesProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
