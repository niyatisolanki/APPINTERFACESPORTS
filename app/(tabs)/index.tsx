// index.tsx

import 'react-native-gesture-handler';
import React from 'react';
import { AppRegistry } from 'react-native';


import appJson from '../../app.json';

const appName = appJson.expo.name;

AppRegistry.registerComponent(appName, () => Root);



import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';


import { UserProvider, useUser } from '@/context/UserContext';
import LoginRegistration from '@/screens/LoginRegistration';
import FeedPage from '@/screens/FeedPage';
import ProgressTrackerPage from '@/screens/ProgressTrackerPage';
import CompetitionTrackerPage from '@/screens/CompetitionTrackerPage';
import ProfilePage from '@/screens/ProfilePage';


const Stack = createStackNavigator();

function AppNavigator() {
  const { user } = useUser();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!user.isLoggedIn ? (
        <Stack.Screen name="Login" component={LoginRegistration} />
      ) : (
        <>
          <Stack.Screen name="Feed" component={FeedPage} />
          <Stack.Screen name="Progress" component={ProgressTrackerPage} />
          <Stack.Screen name="Competition" component={CompetitionTrackerPage} />
          <Stack.Screen name="Profile" component={ProfilePage} />
        </>
      )}
    </Stack.Navigator>
  );
}

function Root() {
  return (
    <UserProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </UserProvider>
  );
}

AppRegistry.registerComponent(appName, () => Root);
