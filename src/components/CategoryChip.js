import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { colors } from "../theme/color";

export default function CategoryChip({ category, selected, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.chip, selected && { backgroundColor: colors.primary }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.emoji}>{category.emoji}</Text>
      <Text style={[styles.text, selected && { color: colors.white }]}>
        {category.name}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.backgroundDeep,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 25,
    marginRight: 10,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  emoji: { fontSize: 14, marginRight: 5 },
  text: { fontSize: 13, fontWeight: "600", color: colors.textLight },
});
