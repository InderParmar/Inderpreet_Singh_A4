// App.js
import React from 'react';
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import EventsStack from "./screens/EventsStack";
import FavoritesStack from "./screens/FavoritesStack";
import { FavoritesProvider } from "./context/FavoritesContext";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <FavoritesProvider>
      <NavigationContainer>
        <Tab.Navigator screenOptions={{ headerShown: false }}>
          <Tab.Screen
            name="Events"
            component={EventsStack}
          />
          <Tab.Screen
            name="Favorites"
            component={FavoritesStack}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </FavoritesProvider>
  );
}