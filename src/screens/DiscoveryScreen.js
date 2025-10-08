// src/screens/DiscoveryScreen.js
import React, { useCallback } from "react";
import { FlatList, View, Text, ActivityIndicator, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from '@expo/vector-icons';
import useMovies from "../hooks/useMovies";
import MovieCard from "../components/MovieCard";

export default function DiscoveryScreen({ navigation }) {
  const { movies, loading, error, refresh } = useMovies();

  const renderItem = useCallback(({ item }) => (
    <MovieCard
      movie={item}
      onPress={() => navigation.navigate("Details", { movie: item })}
    />
  ), [navigation]);

  const keyExtractor = useCallback((item) => item.id.toString(), []);

  const ListEmptyComponent = useCallback(() => {
    if (loading) {
      return (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      );
    }
    if (error) {
      return (
        <View style={styles.centered}>
          <Text style={styles.error}>{error}</Text>
        </View>
      );
    }
    return null;
  }, [loading, error]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Pop Movies</Text>
        <TouchableOpacity 
          style={styles.menuButton}
          accessibilityLabel="Menu"
          accessibilityRole="button"
        >
          <MaterialIcons name="more-vert" size={28} color="#fff" />
        </TouchableOpacity>
      </View>
      <FlatList
        data={movies}
        keyExtractor={keyExtractor}
        numColumns={2}
        renderItem={renderItem}
        refreshing={loading}
        onRefresh={refresh}
        contentContainerStyle={movies.length === 0 ? styles.emptyContainer : styles.grid}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={ListEmptyComponent}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#1a1a1a" 
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: "#1a1a1a",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#fff",
  },
  menuButton: {
    padding: 4,
  },
  grid: { 
    paddingBottom: 32 
  },
  emptyContainer: {
    flex: 1,
  },
  centered: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    backgroundColor: "#1a1a1a",
    paddingTop: 100,
  },
  error: { 
    color: "#ff4444", 
    fontSize: 16 
  },
});