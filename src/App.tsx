import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/hooks/useAuth';
import { useCollection } from '@/hooks/useCollection';

// Screens
import { LoginScreen } from '@/screens/LoginScreen';
import { AlbumScreen } from '@/screens/AlbumScreen';
import { StatsScreen } from '@/screens/StatsScreen';
import { TradeScreen } from '@/screens/TradeScreen';
import { SettingsScreen } from '@/screens/SettingsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function AlbumStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Screen name="AlbumMain" component={AlbumScreen} />
    </Stack.Navigator>
  );
}

function MainTabNavigator() {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.background,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 60
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600'
        }
      }}
    >
      <Tab.Screen
        name="Album"
        component={AlbumStackNavigator}
        options={{
          title: '📚 Álbum',
          tabBarLabel: 'Álbum'
        }}
      />
      <Tab.Screen
        name="Stats"
        component={StatsScreen}
        options={{
          title: '📊 Estatísticas',
          tabBarLabel: 'Estatísticas'
        }}
      />
      <Tab.Screen
        name="Trade"
        component={TradeScreen}
        options={{
          title: '🔄 Trocas',
          tabBarLabel: 'Trocas'
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: '⚙️ Configurações',
          tabBarLabel: 'Config'
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  const theme = useTheme();
  const { isSignedIn, isLoading: authLoading, loadUser, user } = useAuth();
  const { initializeCollection, collection, isLoading: collectionLoading } =
    useCollection();

  useEffect(() => {
    // Load persisted user
    loadUser();
  }, []);

  useEffect(() => {
    // Initialize collection when user is loaded
    if (user && !collection) {
      initializeCollection(user.id);
    }
  }, [user, collection]);

  // Loading state
  if (authLoading || (user && collectionLoading)) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: theme.colors.background
        }}
      >
        <ActivityIndicator
          size="large"
          color={theme.colors.primary}
        />
      </View>
    );
  }

  return (
    <NavigationContainer
      theme={{
        dark: false,
        colors: {
          primary: theme.colors.primary,
          background: theme.colors.background,
          card: theme.colors.surface,
          text: theme.colors.text,
          border: theme.colors.border,
          notification: theme.colors.error
        }
      }}
    >
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animationEnabled: true
        }}
      >
        {!isSignedIn ? (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{
              animationEnabled: false
            }}
          />
        ) : (
          <Stack.Screen
            name="MainTab"
            component={MainTabNavigator}
            options={{
              animationEnabled: false
            }}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
