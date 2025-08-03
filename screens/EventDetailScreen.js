// screens/EventDetailScreen.js
// ScrollView, Image, TouchableOpacity, Alert button (Weeks 03 & 10)
import { useContext } from "react";
import { ScrollView, View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { FavoritesContext } from "../context/FavoritesContext";
import { SafeAreaView } from "react-native";


export default function EventDetailScreen({ route }) {
  const { event } = route.params;
  const { favorites, toggleFavorite } = useContext(FavoritesContext);
  let isFav = false;
  for (const fav of favorites) {
    if (fav.id === event.id) {
      isFav = true;
      break;
    }
  }
  return (
    <SafeAreaView style={{ flex: 1 }}>
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: event.imageUrl }} style={styles.image} />    
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.meta}>{event.date} • {event.time}</Text>
      <Text style={styles.meta}>{event.location}</Text>
      <Text style={styles.desc}>{event.description}</Text>

      <TouchableOpacity
        style={[styles.button, isFav && { backgroundColor: "#e74c3c" }]}    
        onPress={() => toggleFavorite(event)}
      >
{/* week 3  */}
        <Text style={styles.buttonText}>
          {isFav ? "Remove from Favorites" : "Add to Favorites"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, alignItems: "center" },
  image:     { width: "100%", height: 200, borderRadius: 12, marginBottom: 12 },
  title:     { fontSize: 24, fontWeight: "bold" },
  meta:      { fontSize: 16, color: "#555", marginVertical: 4 },
  desc:      { fontSize: 16, lineHeight: 22, marginVertical: 12 },
  button:    { marginTop: 20, padding: 12, borderRadius: 6, backgroundColor: "dodgerblue", width: "80%", alignItems: "center" },
  buttonText:{ color: "white", fontSize: 16, fontWeight: "600" }
});
