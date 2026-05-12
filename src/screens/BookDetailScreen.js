import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useApp } from "../context/AppContent";
import { colors } from "../theme/color";

export default function BookDetailScreen({ route, navigation }) {
  const { book } = route.params;
  const { addToLibrary, removeFromLibrary, isInLibrary } = useApp();
  const saved = isInLibrary(book.id);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Cover Banner */}
        <View style={styles.banner}>
          <Image source={{ uri: book.cover }} style={styles.cover} />
          <View style={styles.overlay} />
          <TouchableOpacity
            style={styles.back}
            onPress={() => navigation.goBack()}
            activeOpacity={0.8}
          >
            <MaterialIcons
              name="arrow-back-ios"
              size={20}
              color={colors.text}
            />
          </TouchableOpacity>
        </View>

        {/* Info Card */}
        <View style={styles.card}>
          <Text style={styles.title}>{book.title}</Text>
          <View style={styles.metaRow}>
            <MaterialIcons name="edit" size={16} color={colors.textMuted} />
            <Text style={styles.author}>{book.author}</Text>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <MaterialIcons name="favorite" size={16} color={colors.primary} />
              <Text style={styles.statValue}>{book.likes}</Text>
              <Text style={styles.statLabel}>J'aime</Text>
            </View>
            <View style={styles.statBox}>
              <MaterialIcons
                name="auto-stories"
                size={16}
                color={colors.textMuted}
              />
              <Text style={styles.statValue}>
                {(book.reads / 1000).toFixed(1)}k
              </Text>
              <Text style={styles.statLabel}>Lectures</Text>
            </View>
            <View style={styles.statBox}>
              <MaterialIcons name="star" size={16} color={colors.gold} />
              <Text style={styles.statValue}>{book.rating}</Text>
              <Text style={styles.statLabel}>Note</Text>
            </View>
          </View>

          <View style={styles.catBadge}>
            <Text style={styles.catText}>{book.category}</Text>
          </View>

          <Text style={styles.descTitle}>Synopsis</Text>
          <Text style={styles.desc}>{book.description}</Text>

          {/* Chapters */}
          <View style={styles.sectionHeader}>
            <MaterialIcons name="menu-book" size={18} color={colors.primary} />
            <Text style={styles.sectionHeaderText}>
              Chapitres ({book.chapters?.length || 0})
            </Text>
          </View>
          {book.chapters?.map((ch, i) => (
            <TouchableOpacity
              key={ch.id}
              style={styles.chapterItem}
              onPress={() => navigation.navigate("Read", { chapter: ch, book })}
              activeOpacity={0.8}
            >
              <Text style={styles.chapterNum}>{i + 1}</Text>
              <Text style={styles.chapterTitle}>{ch.title}</Text>
              <MaterialIcons
                name="chevron-right"
                size={20}
                color={colors.primary}
              />
            </TouchableOpacity>
          ))}

          {/* Actions */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.btn, styles.btnRead]}
              onPress={() =>
                book.chapters?.length &&
                navigation.navigate("Read", { chapter: book.chapters[0], book })
              }
              activeOpacity={0.85}
            >
              <View style={styles.btnInline}>
                <MaterialIcons name="school" size={18} color={colors.white} />
                <Text style={styles.btnReadText}>Lire maintenant</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btn, styles.btnSave, saved && styles.btnSaved]}
              onPress={() =>
                saved ? removeFromLibrary(book.id) : addToLibrary(book.id)
              }
              activeOpacity={0.85}
            >
              <View style={styles.btnInline}>
                <MaterialIcons
                  name={saved ? "favorite" : "favorite-border"}
                  size={18}
                  color={saved ? colors.primary : colors.text}
                />
                <Text
                  style={[styles.btnSaveText, saved && styles.btnSaveTextSaved]}
                >
                  {saved ? "Sauvé" : "Sauvegarder"}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  banner: { height: 280, position: "relative" },
  cover: { width: "100%", height: "100%" },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.primary + "55",
  },
  back: {
    position: "absolute",
    top: 50,
    left: 20,
    backgroundColor: colors.white + "CC",
    borderRadius: 12,
    padding: 8,
  },
  backText: { fontSize: 18, color: colors.text, fontWeight: "700" },
  card: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
    padding: 24,
    minHeight: 600,
  },
  title: {
    fontSize: 24,
    fontWeight: "900",
    color: colors.text,
    marginBottom: 6,
  },
  author: { fontSize: 14, color: colors.textLight, marginBottom: 16 },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: colors.background,
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
  },
  statBox: { alignItems: "center" },
  statValue: { fontSize: 15, fontWeight: "800", color: colors.text },
  statLabel: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  catBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginBottom: 16,
  },
  catText: { color: colors.primaryDark, fontWeight: "700", fontSize: 13 },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 18,
    marginBottom: 10,
  },
  sectionHeaderText: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.text,
  },
  descTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 8,
    marginTop: 8,
  },
  desc: { fontSize: 14, color: colors.textLight, lineHeight: 22 },
  chapterItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 12,
    marginTop: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chapterNum: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.primary,
    color: colors.white,
    textAlign: "center",
    lineHeight: 26,
    fontSize: 12,
    fontWeight: "700",
    marginRight: 10,
  },
  chapterTitle: {
    flex: 1,
    fontSize: 13,
    color: colors.text,
    fontWeight: "600",
  },
  chapterArrow: { color: colors.primary, fontWeight: "700", fontSize: 16 },
  actions: { flexDirection: "row", gap: 12, marginTop: 20 },
  btn: { flex: 1, borderRadius: 16, padding: 14, alignItems: "center" },
  btnInline: { flexDirection: "row", alignItems: "center", gap: 8 },
  btnRead: { backgroundColor: colors.primary },
  btnReadText: { color: colors.white, fontWeight: "800", fontSize: 14 },
  btnSave: {
    backgroundColor: colors.background,
    borderWidth: 2,
    borderColor: colors.border,
  },
  btnSaved: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight + "40",
  },
  btnSaveText: { color: colors.primary, fontWeight: "800", fontSize: 14 },
  btnSaveTextSaved: { color: colors.primary, fontWeight: "800", fontSize: 14 },
  btnSaved: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight + "40",
  },
  btnSaveText: { color: colors.primary, fontWeight: "800", fontSize: 14 },
});
