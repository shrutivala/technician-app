
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CheckCircle2, ArrowLeft } from "lucide-react-native";

type Props = {
  onBack?: () => void;
};

export default function JobCompletionScreen({ onBack }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.content}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <ArrowLeft size={22} color="#263B80" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>

        <View style={styles.iconCircle}>
          <CheckCircle2 size={55} color="#16A36A" />
        </View>

        <Text style={styles.title}>Job Completed!</Text>
        <Text style={styles.subtitle}>
          કામ સફળતાપૂર્વક પૂર્ણ થયું છે.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={onBack}
        >
          <Text style={styles.buttonText}>Back to Dashboard</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F8FF",
  },
  content: {
    flex: 1,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  backButton: {
    position: "absolute",
    top: 20,
    left: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  backText: {
    color: "#263B80",
    fontSize: 14,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#E5F7EF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 25,
    fontWeight: "800",
    color: "#20232A",
  },
  subtitle: {
    fontSize: 15,
    color: "#788395",
    marginTop: 10,
  },
  button: {
    marginTop: 30,
    backgroundColor: "#303A91",
    paddingVertical: 15,
    paddingHorizontal: 28,
    borderRadius: 25,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
});
