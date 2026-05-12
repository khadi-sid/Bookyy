import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import {
    FlatList,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import BookCard from "../components/BookCard";
import { useApp } from "../context/AppContent";
import { colors } from "../theme/color";

export default function ProfileScreen({ navigation }) {
  const { user, books, library, logout } = useApp();
  const myBooks = books.filter((b) => b.addedBy === user?.id);
  const savedBooks = books.filter((b) => library.includes(b.id));

  const handleLogout = () => {
    logout();
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.name?.[0]?.toUpperCase()}
          </Text>
        </View>
        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <MaterialIcons
              name="menu-book"
              size={18}
              color={colors.primary}
              style={styles.statIcon}
            />
            <Text style={styles.statNum}>{myBooks.length}</Text>
            <Text style={styles.statLbl}>Publiés</Text>
          </View>
          <View style={styles.statDiv} />
          <View style={styles.stat}>
            <MaterialIcons
              name="bookmark"
              size={18}
              color={colors.primary}
              style={styles.statIcon}
            />
            <Text style={styles.statNum}>{savedBooks.length}</Text>
            <Text style={styles.statLbl}>Sauvés</Text>
          </View>
        </View>
      </View>

      {myBooks.length > 0 && (
        <>
          <Text style={styles.section}>Mes livres publiés</Text>
          <FlatList
            horizontal
            data={myBooks}
            keyExtractor={(i) => i.id}
            renderItem={({ item }) => (
              <BookCard
                book={item}
                size="small"
                onPress={() =>
                  navigation.navigate("BookDetail", { book: item })
                }
              />
            )}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20 }}
          />
        </>
      )}

      {savedBooks.length > 0 && (
        <>
          <Text style={styles.section}>Ma bibliothèque</Text>
          <FlatList
            horizontal
            data={savedBooks}
            keyExtractor={(i) => i.id}
            renderItem={({ item }) => (
              <BookCard
                book={item}
                size="small"
                onPress={() =>
                  navigation.navigate("BookDetail", { book: item })
                }
              />
            )}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20 }}
          />
        </>
      )}

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <MaterialIcons
          name="logout"
          size={18}
          color={colors.text}
          style={{ marginRight: 8 }}
        />
        <Text style={styles.logoutText}>Se déconnecter</Text>
      </TouchableOpacity>
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    alignItems: "center",
    paddingTop: 70,
    paddingBottom: 30,
    backgroundColor: colors.white,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 6,
    marginBottom: 20,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  avatarText: { fontSize: 38, color: colors.white, fontWeight: "900" },
  name: { fontSize: 22, fontWeight: "900", color: colors.text },
  email: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 4,
    marginBottom: 16,
  },
  statsRow: { flexDirection: "row", alignItems: "center" },
  stat: {
    alignItems: "center",
    paddingHorizontal: 20,
    justifyContent: "center",
  },
  statIcon: { marginBottom: 6 },
  statNum: { fontSize: 24, fontWeight: "900", color: colors.primary },
  statLbl: { fontSize: 12, color: colors.textLight, marginTop: 4 },
  statDiv: { width: 1, height: 40, backgroundColor: colors.border },
  section: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.text,
    paddingHorizontal: 20,
    marginBottom: 12,
    marginTop: 10,
  },
  logoutBtn: {
    marginHorizontal: 24,
    marginTop: 30,
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    borderWidth: 2,
    borderColor: colors.border,
  },
  logoutText: { color: colors.textLight, fontWeight: "700", fontSize: 15 },
});
