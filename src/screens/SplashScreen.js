import { useEffect } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/color";

export default function SplashScreen({ navigation }) {
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.5);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(() => navigation.replace("Login"), 2500);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.logoContainer,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
        ]}
      >
        <Text style={styles.logo}>📚</Text>
        <Text style={styles.appName}>Booky</Text>
        <Text style={styles.tagline}>Lis. Rêve. Partage.</Text>
      </Animated.View>
      <View style={styles.circle1} />
      <View style={styles.circle2} />
      <View style={styles.circle3} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  logoContainer: { alignItems: "center", zIndex: 10 },
  logo: { fontSize: 80, marginBottom: 10 },
  appName: {
    fontSize: 52,
    fontWeight: "900",
    color: colors.white,
    letterSpacing: 2,
  },
  tagline: {
    fontSize: 16,
    color: colors.white + "CC",
    marginTop: 6,
    fontStyle: "italic",
  },
  circle1: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: colors.white + "15",
    top: -80,
    right: -80,
  },
  circle2: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colors.white + "10",
    bottom: 50,
    left: -60,
  },
  circle3: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: colors.primaryDark + "40",
    bottom: -40,
    right: 40,
  },
});
