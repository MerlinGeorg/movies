// src/screens/DiscoveryScreen.js
import React from "react";
import { FlatList, View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import useMovies from "../hooks/useMovies";
import MovieCard from "../components/MovieCard";

export default function DiscoveryScreen({ navigation }) {
  const { movies, loading, error, refresh } = useMovies();

  if (loading) return <View style={styles.centered}><ActivityIndicator size="large" /></View>;
  if (error) return <View style={styles.centered}><Text style={styles.error}>{error}</Text></View>;

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={movies}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        renderItem={({ item }) => (
          <MovieCard
            movie={item}
            onPress={() => navigation.navigate("Details", { movie: item })}
          />
        )}
        refreshing={loading}
        onRefresh={refresh}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  grid: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 32 },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  error: { color: "red", fontSize: 16 },
});
