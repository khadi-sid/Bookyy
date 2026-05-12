import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { colors } from "../theme/color";

export default function ReadScreen({ route, navigation }) {
  const { chapter, book } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.back}
        >
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <View style={styles.topInfo}>
          <Text style={styles.bookTitle} numberOfLines={1}>
            {book.title}
          </Text>
          <Text style={styles.chapterTitle} numberOfLines={1}>
            {chapter.title}
          </Text>
        </View>
      </View>

      <ScrollView style={styles.reader} showsVerticalScrollIndicator={false}>
        <Text style={styles.chapterHeading}>{chapter.title}</Text>
        <View style={styles.divider} />
        <Text style={styles.content}>{chapter.content}</Text>
        <Text style={styles.endNote}>— Fin du chapitre 🌸 —</Text>
        <View style={{ height: 80 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF8FB" },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 55,
    paddingHorizontal: 20,
    paddingBottom: 14,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  back: { marginRight: 12, padding: 4 },
  backText: { fontSize: 20, color: colors.primary, fontWeight: "700" },
  topInfo: { flex: 1 },
  bookTitle: { fontSize: 12, color: colors.textMuted, fontWeight: "600" },
  chapterTitle: { fontSize: 14, color: colors.text, fontWeight: "700" },
  reader: { flex: 1, paddingHorizontal: 24, paddingTop: 28 },
  chapterHeading: {
    fontSize: 22,
    fontWeight: "900",
    color: colors.text,
    marginBottom: 12,
    textAlign: "center",
  },
  divider: {
    height: 3,
    width: 60,
    backgroundColor: colors.primaryLight,
    borderRadius: 10,
    alignSelf: "center",
    marginBottom: 24,
  },
  content: {
    fontSize: 17,
    lineHeight: 30,
    color: "#3D2030",
    fontFamily: "Georgia",
    letterSpacing: 0.3,
  },
  endNote: {
    textAlign: "center",
    color: colors.textMuted,
    fontSize: 14,
    fontStyle: "italic",
    marginTop: 40,
  },
});
