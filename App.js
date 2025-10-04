import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator, StatusBar, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ChecklistScreen from './Logic/src/screens/ChecklistScreen';
import VenueScreen from './Logic/src/screens/VenueScreen';
import AuthScreen from './Logic/src/screens/AuthScreen';
import { getUser, clearUser } from './Logic/src/storage/StorageService';
import { Colors } from './Logic/src/constants/Colors';
import ThemeButton from './Logic/src/components/ThemeButton';

const Stack = createNativeStackNavigator();

const MainTabs = ({ onLogout }) => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: Colors.primary },
        headerTintColor: Colors.textLight,
        headerTitleStyle: { fontWeight: 'bold' },
        headerTitleAlign: 'left',
        headerRight: () => (
          <ThemeButton
            title="Logout"
            onPress={onLogout}
            style={styles.logoutButton}
            textStyle={styles.logoutText}
            iconName="log-out-outline"
          />
        ),
      }}
    >
      <Stack.Screen
        name="Checklist"
        component={ChecklistScreen}
        options={{ title: '💍 Wedding Checklist' }}
      />
      <Stack.Screen
        name="Venues"
        component={VenueScreen}
        options={{ title: '📍 Venue Search' }}
      />
    </Stack.Navigator>
  );
};

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuthStatus = async () => {
      const user = await getUser();
      if (user) {
        setIsLoggedIn(true);
      }
      setIsLoading(false);
    };
    checkAuthStatus();
  }, []);

  const handleLogout = async () => {
    await clearUser();
    setIsLoggedIn(false);
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      {isLoggedIn ? (
        <MainTabs onLogout={handleLogout} />
      ) : (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Auth" options={{ title: 'Welcome' }}>
            {(props) => <AuthScreen {...props} setIsLoggedIn={setIsLoggedIn} />}
          </Stack.Screen>
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.secondary,
  },
  logoutButton: {
    backgroundColor: 'transparent',
    paddingVertical: 5,
    paddingHorizontal: 10,
    shadowOpacity: 0,
    elevation: 0,
    marginVertical: 0,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textLight,
  },
});

export default App;
