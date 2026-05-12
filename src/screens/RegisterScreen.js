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

export default function RegisterScreen({ navigation }) {
  const { register } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!name || !email || !password)
      return Alert.alert("Oops 🌸", "Remplis tous les champs !");
    if (password.length < 6)
      return Alert.alert(
        "Oops 🌸",
        "Mot de passe trop court (6 caractères min)",
      );
    register(name, email, password);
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
        <TouchableOpacity
          style={styles.back}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <MaterialIcons
            name="arrow-back-ios"
            size={18}
            color={colors.primary}
          />
          <Text style={styles.backText}>Retour</Text>
        </TouchableOpacity>

        <View style={styles.header}>
          <MaterialIcons
            name="person-add"
            size={42}
            color={colors.primaryDark}
            style={styles.logo}
          />
          <Text style={styles.title}>Créer un compte</Text>
          <Text style={styles.subtitle}>
            Rejoins notre communauté de lectrices 🌸
          </Text>
        </View>

        <View style={styles.form}>
          {[
            {
              label: "Nom",
              value: name,
              setter: setName,
              placeholder: "Ton prénom",
              type: "default",
              icon: "badge",
            },
            {
              label: "Email",
              value: email,
              setter: setEmail,
              placeholder: "ton@email.com",
              type: "email-address",
              icon: "email",
            },
            {
              label: "Mot de passe",
              value: password,
              setter: setPassword,
              placeholder: "••••••••",
              secure: true,
              icon: "lock",
            },
          ].map((field) => (
            <View key={field.label} style={styles.inputWrapper}>
              <Text style={styles.label}>{field.label}</Text>
              <View style={styles.inputRow}>
                <MaterialIcons
                  name={field.icon}
                  size={18}
                  color={colors.primaryDark}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder={field.placeholder}
                  placeholderTextColor={colors.textMuted}
                  value={field.value}
                  onChangeText={field.setter}
                  keyboardType={field.type || "default"}
                  autoCapitalize={
                    field.type === "email-address" ? "none" : "words"
                  }
                  secureTextEntry={field.secure || false}
                />
              </View>
            </View>
          ))}

          <TouchableOpacity
            style={styles.button}
            onPress={handleRegister}
            activeOpacity={0.85}
          >
            <View style={styles.buttonContent}>
              <MaterialIcons name="check" size={18} color={colors.white} />
              <Text style={styles.buttonText}>S'inscrire</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flexGrow: 1, padding: 28 },
  back: {
    marginTop: 20,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  backText: {
    color: colors.primary,
    fontWeight: "700",
    fontSize: 15,
    marginLeft: 6,
  },
  header: { alignItems: "center", marginBottom: 30 },
  logo: { marginBottom: 8 },
  title: { fontSize: 28, fontWeight: "900", color: colors.text },
  subtitle: {
    fontSize: 14,
    color: colors.textLight,
    marginTop: 5,
    textAlign: "center",
  },
  form: {
    backgroundColor: colors.white,
    borderRadius: 28,
    padding: 24,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 8,
  },
  inputWrapper: { marginBottom: 18 },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.textLight,
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.background,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  inputIcon: { marginRight: 10 },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    marginTop: 8,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  buttonText: {
    color: colors.white,
    fontSize: 17,
    fontWeight: "800",
    marginLeft: 8,
  },
});
