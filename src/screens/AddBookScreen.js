import { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useApp } from "../context/AppContent";
import { categories } from "../data/mockData";
import { colors } from "../theme/color";

export default function AddBookScreen({ navigation }) {
  const { addBook, user } = useApp();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState(user?.name || "");
  const [desc, setDesc] = useState("");
  const [catId, setCatId] = useState("1");
  const [chapterTitle, setChapterTitle] = useState("");
  const [chapterContent, setChapterContent] = useState("");

  const handleSubmit = () => {
    if (!title || !desc || !chapterTitle || !chapterContent)
      return Alert.alert("Oops 🌸", "Remplis tous les champs !");
    const cat = categories.find((c) => c.id === catId);
    addBook({
      title,
      author,
      description: desc,
      category: cat?.name,
      categoryId: catId,
      cover: `https://picsum.photos/seed/${Date.now()}/200/300`,
      chapters: [{ id: "c1", title: chapterTitle, content: chapterContent }],
    });
    Alert.alert("Super 🌸", "Ton livre a été publié !", [
      { text: "OK", onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scroll}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.pageTitle}>✍️ Publier un livre</Text>

      {[
        {
          label: "Titre du livre",
          value: title,
          setter: setTitle,
          placeholder: "Mon histoire...",
        },
        {
          label: "Auteur",
          value: author,
          setter: setAuthor,
          placeholder: "Ton nom",
        },
      ].map((f) => (
        <View key={f.label} style={styles.field}>
          <Text style={styles.label}>{f.label}</Text>
          <TextInput
            style={styles.input}
            placeholder={f.placeholder}
            placeholderTextColor={colors.textMuted}
            value={f.value}
            onChangeText={f.setter}
          />
        </View>
      ))}

      <View style={styles.field}>
        <Text style={styles.label}>Catégorie</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[styles.catBtn, catId === cat.id && styles.catBtnActive]}
              onPress={() => setCatId(cat.id)}
            >
              <Text style={styles.catBtnText}>
                {cat.emoji} {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Synopsis</Text>
        <TextInput
          style={[styles.input, styles.textarea]}
          placeholder="De quoi parle ton histoire ?"
          placeholderTextColor={colors.textMuted}
          value={desc}
          onChangeText={setDesc}
          multiline
          numberOfLines={4}
        />
      </View>

      <Text style={styles.sectionTitle}>📑 Premier chapitre</Text>
      <View style={styles.field}>
        <Text style={styles.label}>Titre du chapitre</Text>
        <TextInput
          style={styles.input}
          placeholder="Chapitre 1 - ..."
          placeholderTextColor={colors.textMuted}
          value={chapterTitle}
          onChangeText={setChapterTitle}
        />
      </View>
      <View style={styles.field}>
        <Text style={styles.label}>Contenu</Text>
        <TextInput
          style={[styles.input, styles.bigArea]}
          placeholder="Il était une fois..."
          placeholderTextColor={colors.textMuted}
          value={chapterContent}
          onChangeText={setChapterContent}
          multiline
          numberOfLines={8}
        />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit}
        activeOpacity={0.85}
      >
        <Text style={styles.buttonText}>Publier 💕</Text>
      </TouchableOpacity>
      <View style={{ height: 80 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: 24, paddingTop: 60 },
  pageTitle: {
    fontSize: 28,
    fontWeight: "900",
    color: colors.text,
    marginBottom: 24,
  },
  field: { marginBottom: 18 },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.textLight,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 14,
    fontSize: 14,
    color: colors.text,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  textarea: { height: 90, textAlignVertical: "top" },
  bigArea: { height: 150, textAlignVertical: "top" },
  catBtn: {
    backgroundColor: colors.backgroundDeep,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  catBtnActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  catBtnText: { fontSize: 13, fontWeight: "600", color: colors.text },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 14,
    marginTop: 8,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  buttonText: { color: colors.white, fontSize: 17, fontWeight: "800" },
});
