// src/screens/DetailsScreen.js
import React, { useState, useRef, useCallback } from "react";
import { View, ScrollView, Text, Image, StyleSheet, TouchableOpacity, Modal, Dimensions, Platform } from "react-native";
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { buildImageUrl } from "../api/tmdb";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const TOOLTIP_WIDTH = 320;
const TOOLTIP_HEIGHT = 110;
const PADDING = 16;

export default function DetailsScreen({ route, navigation }) {
  const { movie } = route.params;
  const year = movie.release_date ? movie.release_date.split('-')[0] : '';
  const [tooltipVisible, setTooltipVisible] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const topKBadgeRef = useRef(null);
  const trailerKBadgeRef = useRef(null);
  const insets = useSafeAreaInsets();

  const showTooltip = useCallback((ref) => {
    ref.current?.measureInWindow((x, y, width, height) => {
      // Calculate horizontal position (centered above the badge)
      let tooltipX = x + width / 2 - TOOLTIP_WIDTH / 2;

      // Check left boundary
      if (tooltipX < PADDING) {
        tooltipX = PADDING;
      }

      // Check right boundary
      if (tooltipX + TOOLTIP_WIDTH > SCREEN_WIDTH - PADDING) {
        tooltipX = SCREEN_WIDTH - TOOLTIP_WIDTH - PADDING;
      }

      // Always position above the badge
      let tooltipY = y - TOOLTIP_HEIGHT - 20;

      // But ensure it doesn't go into safe area (status bar)
      const topSafeArea = insets.top + PADDING;
      if (tooltipY < topSafeArea) {
        tooltipY = topSafeArea;
      }

      setTooltipPosition({
        x: tooltipX,
        y: tooltipY,
      });
      setTooltipVisible(true);
    });
  }, [insets.top]);

  const hideTooltip = useCallback(() => {
    setTooltipVisible(false);
  }, []);

  const handleBackPress = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const posterUri = buildImageUrl(movie.poster_path, "w342");

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <TouchableOpacity 
          onPress={handleBackPress} 
          style={styles.backButton}
          accessibilityLabel="Go back"
          accessibilityRole="button"
        >
          <MaterialIcons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Movie details</Text>
        <TouchableOpacity 
          style={styles.menuButton}
          accessibilityLabel="More options"
          accessibilityRole="button"
        >
          <MaterialIcons name="more-vert" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
      
      <View style={styles.titleBar}>
        <Text style={styles.movieTitle} numberOfLines={2}>
          {movie.original_title}
        </Text>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.posterContainer}>
          <Image
            source={{ uri: posterUri }}
            style={styles.poster}
            resizeMode="cover"
          />
          <View style={styles.infoColumn}>
            <View style={styles.topInfo}>
              <View style={styles.yearBadge}>
                <Text style={styles.yearText}>{year}</Text>
                <TouchableOpacity 
                  ref={topKBadgeRef}
                  style={styles.kBadge}
                  onPress={() => showTooltip(topKBadgeRef)}
                  accessibilityLabel="View comment by Kelvin Modesto"
                  accessibilityRole="button"
                >
                  <Text style={styles.kText}>K</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.ratingContainer}>
                <Text style={styles.ratingText}>
                  {movie.vote_average.toFixed(1)}/10
                </Text>
              </View>
            </View>
            <TouchableOpacity 
              style={styles.favoriteButton}
              accessibilityLabel="Add to favorites"
              accessibilityRole="button"
            >
              <Text style={styles.favoriteButtonText}>Add to Favorite</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.overview}>{movie.overview}</Text>

        <View style={styles.trailersSection}>
          <Text style={styles.trailersTitle}>TRAILERS</Text>
          <View style={styles.separator} />
          
          <TouchableOpacity 
            style={styles.trailerItem}
            accessibilityLabel="Play trailer 1"
            accessibilityRole="button"
          >
            <View style={styles.playButton}>
              <MaterialIcons name="play-arrow" size={20} color="#666" />
            </View>
            <Text style={styles.trailerText}>Play trailer 1</Text>
            <TouchableOpacity 
              ref={trailerKBadgeRef}
              style={styles.kBadgeSmall}
              onPress={() => showTooltip(trailerKBadgeRef)}
              accessibilityLabel="View comment by Kelvin Modesto"
              accessibilityRole="button"
            >
              <Text style={styles.kTextSmall}>K</Text>
            </TouchableOpacity>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.trailerItem}
            accessibilityLabel="Play trailer 2"
            accessibilityRole="button"
          >
            <View style={styles.playButton}>
              <MaterialIcons name="play-arrow" size={20} color="#666" />
            </View>
            <Text style={styles.trailerText}>Play trailer 2</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Tooltip Modal */}
      <Modal
        visible={tooltipVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={hideTooltip}
        statusBarTranslucent
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={hideTooltip}
          accessibilityLabel="Close tooltip"
          accessibilityRole="button"
        >
          <View 
            style={[
              styles.tooltipContainer,
              {
                left: tooltipPosition.x,
                top: tooltipPosition.y,
              }
            ]}
          >
            <View style={styles.tooltipHeader}>
              <View style={styles.tooltipKBadge}>
                <Text style={styles.tooltipKText}>K</Text>
              </View>
              <View style={styles.tooltipHeaderText}>
                <Text style={styles.tooltipName}>Kelvin Modesto</Text>
                <Text style={styles.tooltipTime}>4 mo. ago</Text>
              </View>
            </View>
            <Text style={styles.tooltipMessage}>
              I don't see trailer links available neither.
            </Text>
            {/* Triangle pointer */}
            <View style={styles.tooltipArrow} />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#f5f5f5" 
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#4a4a4a",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
    flex: 1,
    marginLeft: 16,
  },
  menuButton: {
    padding: 4,
  },
  titleBar: {
    backgroundColor: "#8a8a7a",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  movieTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#fff",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  posterContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
    flexDirection: "row",
    alignItems: "flex-start",
  },
  poster: {
    width: 140,
    height: 210,
    borderRadius: 8,
    backgroundColor: "#ddd",
  },
  infoColumn: {
    marginLeft: 16,
    flex: 1,
    height: 210,
    justifyContent: "space-between",
  },
  topInfo: {
    flex: 1,
  },
  yearBadge: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  yearText: {
    fontSize: 16,
    color: "#333",
    marginRight: 8,
  },
  kBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#0099ff",
    justifyContent: "center",
    alignItems: "center",
  },
  kText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
  ratingContainer: {
    marginBottom: 12,
  },
  ratingText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
  },
  favoriteButton: {
    backgroundColor: "#6a6a5a",
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: "center",
  },
  favoriteButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  overview: {
    fontSize: 15,
    lineHeight: 22,
    color: "#333",
    paddingHorizontal: 16,
    marginTop: 20,
  },
  trailersSection: {
    paddingHorizontal: 16,
    marginTop: 30,
  },
  trailersTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#666",
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#ddd",
    marginBottom: 16,
  },
  trailerItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 12,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  playButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  trailerText: {
    fontSize: 15,
    color: "#333",
    flex: 1,
  },
  kBadgeSmall: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#0099ff",
    justifyContent: "center",
    alignItems: "center",
  },
  kTextSmall: {
    fontSize: 14,
    fontWeight: "700",
    color: "#fff",
  },
  // Tooltip styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
  },
  tooltipContainer: {
    position: 'absolute',
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    width: TOOLTIP_WIDTH,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  tooltipHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  tooltipKBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#0099ff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  tooltipKText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },
  tooltipHeaderText: {
    flex: 1,
  },
  tooltipName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  tooltipTime: {
    fontSize: 13,
    color: "#666",
    marginTop: 2,
  },
  tooltipMessage: {
    fontSize: 14,
    lineHeight: 20,
    color: "#555",
  },
  tooltipArrow: {
    position: 'absolute',
    bottom: -8,
    left: '50%',
    marginLeft: -8,
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderTopWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#fff',
  },
});