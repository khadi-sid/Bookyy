import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useState } from "react";
import {
    FlatList,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import BookCard from "../components/BookCard";
import CategoryChip from "../components/CategoryChip";
import { useApp } from "../context/AppContent";
import { categories } from "../data/mockData";
import { colors } from "../theme/color";

export default function HomeScreen({ navigation }) {
  const { books, user } = useApp();
  const [selectedCat, setSelectedCat] = useState(null);
  const [search, setSearch] = useState("");

  const featured = books.filter((b) => b.isFeatured);
  const filtered = books.filter((b) => {
    const matchCat = selectedCat ? b.categoryId === selectedCat : true;
    const matchSearch =
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Bonjour {user?.name} 🌸</Text>
            <Text style={styles.subtitle}>Que veux-tu lire aujourd'hui ?</Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate("Profile")}
            style={styles.avatar}
          >
            <Text style={styles.avatarText}>
              {user?.name?.[0]?.toUpperCase() || "👤"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <MaterialIcons
            name="search"
            size={20}
            color={colors.textMuted}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Chercher un livre ou auteur..."
            placeholderTextColor={colors.textMuted}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Featured */}
        {!search && (
          <>
            <Text style={styles.sectionTitle}>✨ En vedette</Text>
            <FlatList
              horizontal
              data={featured}
              keyExtractor={(i) => i.id}
              renderItem={({ item }) => (
                <BookCard
                  book={item}
                  onPress={() =>
                    navigation.navigate("BookDetail", { book: item })
                  }
                />
              )}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                paddingHorizontal: 20,
                paddingBottom: 10,
              }}
            />
          </>
        )}

        {/* Categories */}
        <Text style={styles.sectionTitle}>📂 Catégories</Text>
        <FlatList
          horizontal
          data={[
            { id: null, name: "Tout", emoji: "📚", color: colors.primary },
            ...categories,
          ]}
          keyExtractor={(i) => String(i.id)}
          renderItem={({ item }) => (
            <CategoryChip
              category={item}
              selected={selectedCat === item.id}
              onPress={() => setSelectedCat(item.id === null ? null : item.id)}
            />
          )}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 10 }}
        />

        {/* All books */}
        <Text style={styles.sectionTitle}>
          <MaterialIcons name="menu-book" size={18} color={colors.primary} />{" "}
          {selectedCat
            ? categories.find((c) => c.id === selectedCat)?.name
            : "Tous les livres"}
        </Text>

        {filtered.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialIcons
              name="sentiment-dissatisfied"
              size={48}
              color={colors.textMuted}
            />
            <Text style={styles.emptyText}>
              Aucun livre trouvé pour cette recherche.
            </Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {filtered.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                size="small"
                onPress={() => navigation.navigate("BookDetail", { book })}
              />
            ))}
          </View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  greeting: { fontSize: 24, fontWeight: "900", color: colors.text },
  subtitle: { fontSize: 14, color: colors.textLight, marginTop: 2 },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: colors.white, fontWeight: "900", fontSize: 18 },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    marginHorizontal: 20,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 20,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: colors.text },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.text,
    paddingHorizontal: 20,
    marginBottom: 12,
    marginTop: 8,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 14,
    gap: 10,
  },
});
