// src/screens/DetailsScreen.js
import React from "react";
import { View, ScrollView, Text, Image, StyleSheet } from "react-native";
import { buildImageUrl } from "../api/tmdb";

export default function DetailsScreen({ route }) {
  const { movie } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: buildImageUrl(movie.poster_path, "w342") }}
        style={styles.poster}
      />
      <View style={styles.content}>
        <Text style={styles.title}>{movie.original_title}</Text>
        <Text style={styles.meta}>⭐ {movie.vote_average.toFixed(1)} | {movie.release_date}</Text>
        <Text style={styles.overview}>{movie.overview}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  poster: { width: "100%", height: 400, resizeMode: "cover" },
  content: { paddingHorizontal: 16, paddingVertical: 20 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 8, color: "#111" },
  meta: { fontSize: 16, fontWeight: "500", marginBottom: 16, color: "#666" },
  overview: { fontSize: 16, lineHeight: 22, color: "#333" },
});
