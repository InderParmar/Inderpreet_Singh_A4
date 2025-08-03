// screens/EventsListScreen.js
// FlatList & Firestore fetch (Weeks 05 & 10)
import { useEffect, useState } from "react";
import { FlatList, View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { collection, getDocs } from "firebase/firestore";
import { FirebaseDB } from "../config/FirebaseConfig";
import { SafeAreaView } from "react-native";


export default function EventsListScreen({ navigation }) {
  const [events, setEvents] = useState([]);

// Firestore getDocs  from Week 10
  useEffect(() => {
    async function load() {
      const snap = await getDocs(collection(FirebaseDB, "events"));
      setEvents(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }
    load();
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => navigation.navigate("EventDetail", { event: item })}  // Stack nav (Week 06)
    >
      <Image source={{ uri: item.thumbnailUrl }} style={styles.thumbnail} />
      <View style={styles.info}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.sub}>{item.date} • {item.location}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
    <FlatList
      data={events}
      keyExtractor={item => item.id}
      renderItem={renderItem}
      contentContainerStyle={{ padding: 10 }}
    />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  itemContainer: { flexDirection: "row", marginBottom: 12 },
  thumbnail:     { width: 64, height: 64, borderRadius: 8 },
  info:          { marginLeft: 10, justifyContent: "center" },
  title:         { fontSize: 16, fontWeight: "600" },
  sub:           { fontSize: 14, color: "#555" },
});
