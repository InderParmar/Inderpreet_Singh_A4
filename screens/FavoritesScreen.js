// screens/FavoritesScreen.js
// SafeAreaView (Week 02), FlatList (Week 05), Alert & Button (Week 03)
import { useContext } from "react";
import {
  SafeAreaView,
  View,
  FlatList,
  Text,
  TouchableOpacity,
  Button,
  Alert,
  StyleSheet
} from "react-native";
import { FavoritesContext } from "../context/FavoritesContext";

export default function FavoritesScreen({ navigation }) {
  const { favorites, toggleFavorite, setFavorites } = useContext(FavoritesContext);

  const clearAll = () => {
    Alert.alert(
      "Clear All Favorites",
      "Are you sure you want to remove all favorites?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Yes, clear", style: "destructive", onPress: () => setFavorites([]) }
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <TouchableOpacity
        style={styles.itemTouch}
        onPress={() =>
          navigation.navigate("EventDetail", { event: item })  // Week 06 stack nav
        }
      >
        <Text style={styles.title}>{item.title}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => toggleFavorite(item)}>
        <Text style={styles.remove}>Remove</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {favorites.length > 0 && (
        <View style={styles.clearWrapper}>
          <Button title="Clear All Favorites" onPress={clearAll} color="#e74c3c" />
        </View>
      )}

      <FlatList
        data={favorites}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={favorites.length === 0 && styles.emptyContainer}
        ListEmptyComponent={<Text style={styles.emptyText}>No favorites yet.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:      { flex: 1, backgroundColor: "#fff" },
  clearWrapper:   { padding: 10 },
  itemContainer:  { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 12, borderBottomWidth: 1, borderColor: "#ddd" },
  itemTouch:      { flex: 1 },
  title:          { fontSize: 16 },
  remove:         { color: "#e74c3c", fontWeight: "600" },
  emptyContainer: { flexGrow: 1, justifyContent: "center", alignItems: "center" },
  emptyText:      { fontSize: 18, color: "#888" },
});
