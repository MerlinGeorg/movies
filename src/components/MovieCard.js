// src/components/MovieCard.js
import React from "react";
import { TouchableOpacity, Image, Text, StyleSheet, Dimensions } from "react-native";
import { buildImageUrl } from "../api/tmdb";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 16 * 2 - 12) / 2;
const CARD_HEIGHT = CARD_WIDTH * 1.5;

export default function MovieCard({ movie, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image
        source={{ uri: buildImageUrl(movie.poster_path) }}
        style={styles.image}
      />
      <Text style={styles.title} numberOfLines={1}>
        {movie.original_title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    marginBottom: 16,
    marginRight: 12,
  },
  image: {
    width: "100%",
    height: CARD_HEIGHT,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: "#eee",
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#222",
  },
});
