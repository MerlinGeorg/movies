// src/components/MovieCard.js
import React, { memo } from "react";
import { TouchableOpacity, Image, StyleSheet, Dimensions } from "react-native";
import { buildImageUrl } from "../api/tmdb";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width / 2;
const CARD_HEIGHT = CARD_WIDTH * 1.5;

function MovieCard({ movie, onPress }) {
  const imageUri = buildImageUrl(movie.poster_path, "w342");

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={onPress} 
      activeOpacity={0.7}
      accessibilityLabel={`View details for ${movie.original_title}`}
      accessibilityRole="button"
    >
      <Image
        source={{ uri: imageUri }}
        style={styles.image}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );
}

// Memoize to prevent unnecessary re-renders
export default memo(MovieCard, (prevProps, nextProps) => {
  return prevProps.movie.id === nextProps.movie.id;
});

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
  },
  image: {
    width: "100%",
    height: CARD_HEIGHT,
    backgroundColor: "#2a2a2a",
  },
});