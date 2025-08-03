// screens/EventsStack.js
// Native Stack navigator setup (Week 06)
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import EventsListScreen  from "./EventsListScreen";
import EventDetailScreen from "./EventDetailScreen";

const Stack = createNativeStackNavigator();

export default function EventsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="EventsList" component={EventsListScreen}   options={{ title: "All Events" }}    />
      <Stack.Screen name="EventDetail" component={EventDetailScreen} options={{ title: "Event Details" }} />
    </Stack.Navigator>
  );
}
