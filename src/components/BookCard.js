import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors } from "../theme/color";

export default function BookCard({ book, onPress, size = "medium" }) {
  const isSmall = size === "small";

  return (
    <TouchableOpacity
      style={[styles.card, isSmall && styles.cardSmall]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <Image
        source={{ uri: book.cover }}
        style={[styles.cover, isSmall && styles.coverSmall]}
        resizeMode="cover"
      />
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{book.category}</Text>
      </View>
      <View style={styles.info}>
        <Text
          style={[styles.title, isSmall && styles.titleSmall]}
          numberOfLines={2}
        >
          {book.title}
        </Text>
        <View style={styles.authorRow}>
          <MaterialIcons name="edit" size={12} color={colors.textMuted} />
          <Text style={styles.author} numberOfLines={1}>
            {book.author}
          </Text>
        </View>
        <View style={styles.stats}>
          <View style={styles.statItem}>
            <MaterialIcons
              name="favorite"
              size={12}
              color={colors.primaryDark}
            />
            <Text style={styles.stat}>{book.likes}</Text>
          </View>
          <View style={styles.statItem}>
            <MaterialIcons
              name="menu-book"
              size={12}
              color={colors.textMuted}
            />
            <Text style={styles.stat}>{(book.reads / 1000).toFixed(1)}k</Text>
          </View>
          <View style={styles.statItem}>
            <MaterialIcons name="star" size={12} color={colors.gold} />
            <Text style={styles.stat}>{book.rating}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 150,
    backgroundColor: colors.card,
    borderRadius: 18,
    marginRight: 14,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
    overflow: "hidden",
  },
  cardSmall: { width: 120 },
  cover: { width: "100%", height: 200 },
  coverSmall: { height: 160 },
  badge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: colors.primary + "EE",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  badgeText: { color: colors.white, fontSize: 9, fontWeight: "700" },
  info: { padding: 10 },
  title: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 6,
  },
  titleSmall: { fontSize: 11 },
  authorRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  author: {
    fontSize: 10,
    color: colors.textLight,
    marginLeft: 6,
    flexShrink: 1,
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  stat: { fontSize: 9, color: colors.textMuted, marginLeft: 4 },
});
