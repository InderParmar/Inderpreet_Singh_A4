// screens/FavoritesStack.js
// Native Stack navigator setup (Week 06)
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import FavoritesScreen from "./FavoritesScreen";
import EventDetailScreen from "./EventDetailScreen";

const Stack = createNativeStackNavigator();

export default function FavoritesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="FavoritesList"
        component={FavoritesScreen}
        options={{ title: "Favorites" }}
      />
      <Stack.Screen
        name="EventDetail"
        component={EventDetailScreen}
        options={{ title: "Event Details" }}
      />
    </Stack.Navigator>
  );
}
