import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useApp } from "../context/AppContent";
import { colors } from "../theme/color";

export default function LoginScreen({ navigation }) {
  const { login } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password)
      return Alert.alert("Oops 🌸", "Remplis tous les champs !");
    const ok = login(email, password);
    if (!ok) Alert.alert("Erreur", "Identifiants incorrects");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <MaterialIcons
              name="local-library"
              size={42}
              color={colors.primaryDark}
            />
          </View>
          <Text style={styles.title}>Bon retour !</Text>
          <Text style={styles.subtitle}>
            Connecte-toi pour continuer à lire
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Email</Text>
            <View style={styles.inputRow}>
              <MaterialIcons
                name="email"
                size={20}
                color={colors.primaryDark}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="ton@email.com"
                placeholderTextColor={colors.textMuted}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Mot de passe</Text>
            <View style={styles.inputRow}>
              <MaterialIcons
                name="lock"
                size={20}
                color={colors.primaryDark}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="••••••••"
                placeholderTextColor={colors.textMuted}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={handleLogin}
            activeOpacity={0.85}
          >
            <View style={styles.buttonContent}>
              <MaterialIcons name="login" size={20} color={colors.white} />
              <Text style={styles.buttonText}>Se connecter</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate("Register")}
            style={styles.link}
          >
            <Text style={styles.linkText}>
              Pas encore de compte ?{" "}
              <Text style={styles.linkBold}>S'inscrire</Text>
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.deco1} />
        <View style={styles.deco2} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flexGrow: 1, padding: 28, justifyContent: "center" },
  header: { alignItems: "center", marginBottom: 36 },
  logoContainer: {
    width: 88,
    height: 88,
    borderRadius: 28,
    backgroundColor: colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    shadowColor: colors.primaryLight,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.14,
    shadowRadius: 22,
    elevation: 5,
  },
  title: { fontSize: 32, fontWeight: "900", color: colors.text },
  subtitle: {
    fontSize: 15,
    color: colors.textLight,
    marginTop: 6,
    textAlign: "center",
    lineHeight: 22,
  },
  form: {
    backgroundColor: colors.white,
    borderRadius: 28,
    padding: 26,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 24,
    elevation: 10,
  },
  inputWrapper: { marginBottom: 18 },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.textLight,
    marginBottom: 10,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.background,
    borderRadius: 14,
    borderWidth: 1.2,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  inputIcon: { marginRight: 12 },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    padding: 0,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 8,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: colors.white,
    fontSize: 17,
    fontWeight: "800",
    marginLeft: 10,
  },
  link: { marginTop: 16, alignItems: "center" },
  linkText: { color: colors.textLight, fontSize: 14 },
  linkBold: { color: colors.primary, fontWeight: "700" },
  deco1: {
    position: "absolute",
    top: -50,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colors.primaryLight + "30",
  },
  deco2: {
    position: "absolute",
    bottom: -40,
    left: -40,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: colors.secondary + "25",
  },
});
