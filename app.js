import "react-native-gesture-handler";
import { AppProvider } from "./src/context/AppContent";
import AppNavigator from "./src/navigation/AppNavigator";

export default function App() {
  return (
    <AppProvider>
      <AppNavigator />
    </AppProvider>
  );
}
