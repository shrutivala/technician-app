
import React, { useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
  StatusBar,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import {
  Menu,
  UserRound,
  Camera,
  Search,
  Plus,
  X,
  CheckCircle2,
} from "lucide-react-native";

import * as ImagePicker from "expo-image-picker";

import WaveBackground from "./WaveBackground";

type JobStatus =
  | "Work in Progress"
  | "Pending Parts"
  | "Resolved";

type JobExecutionProps = {
  onBack?: () => void;
  onUpdate?: (data: {
    beforePhoto: string | null;
    afterPhoto: string | null;
    parts: string[];
    status: JobStatus;
  }) => void;
};

export default function JobExecutionScreen({
  onBack,
  onUpdate,
}: JobExecutionProps) {
  const [beforePhoto, setBeforePhoto] = useState<string | null>(null);
  const [afterPhoto, setAfterPhoto] = useState<string | null>(null);

  const [partSearch, setPartSearch] = useState("");
  const [parts, setParts] = useState<string[]>(["Filter Valve V2"]);

  const [status, setStatus] =
    useState<JobStatus>("Work in Progress");

  const pickPhoto = async (
    type: "before" | "after"
  ) => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission Required",
          "Please allow photo gallery access."
        );
        return;
      }

      const result =
        await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ["images"],
          allowsEditing: true,
          quality: 0.8,
        });

      if (!result.canceled && result.assets.length > 0) {
        if (type === "before") {
          setBeforePhoto(result.assets[0].uri);
        } else {
          setAfterPhoto(result.assets[0].uri);
        }
      }
    } catch (error) {
      Alert.alert("Error", "Unable to select photo.");
    }
  };

  const addPart = () => {
    const newPart = partSearch.trim();

    if (!newPart) {
      Alert.alert("Enter Part", "Please enter a part name.");
      return;
    }

    if (parts.some(
      (part) => part.toLowerCase() === newPart.toLowerCase()
    )) {
      Alert.alert("Already Added", "This part is already selected.");
      return;
    }

    setParts((previous) => [...previous, newPart]);
    setPartSearch("");
  };

  const removePart = (partToRemove: string) => {
    setParts((previous) =>
      previous.filter((part) => part !== partToRemove)
    );
  };

  const handleUpdate = () => {
    if (onUpdate) {
      onUpdate({
        beforePhoto,
        afterPhoto,
        parts,
        status,
      });
    } else {
      Alert.alert(
        "Job Status",
        "Your screen is ready. Connect the update API to save this job."
      );
    }
  };

  const statuses: JobStatus[] = [
    "Work in Progress",
    "Pending Parts",
    "Resolved",
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        backgroundColor="#F6F8FF"
        barStyle="dark-content"
      />

      <WaveBackground>
        <View style={styles.container}>

          {/* HEADER */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.menuButton}
              onPress={onBack}
            >
              <Menu size={21} color="#263B80" />
            </TouchableOpacity>

            <Text style={styles.brandName}>
              CMS Field Pro
            </Text>

            <TouchableOpacity style={styles.profileButton}>
              <UserRound size={21} color="#263B80" />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scrollContent}
          >

            {/* TITLE */}
            <View style={styles.titleContainer}>
              <Text style={styles.title}>
                Job Execution
              </Text>

              <Text style={styles.subtitle}>
                કામની વિગતો
              </Text>
            </View>

            {/* WORK PHOTOS */}
            <Text style={styles.sectionTitle}>
              Upload Work Photos
            </Text>

            <View style={styles.photoRow}>
              {/* BEFORE PHOTO */}
              <TouchableOpacity
                style={styles.photoBox}
                activeOpacity={0.8}
                onPress={() => pickPhoto("before")}
              >
                {beforePhoto ? (
                  <Image
                    source={{ uri: beforePhoto }}
                    style={styles.selectedPhoto}
                  />
                ) : (
                  <>
                    <View style={styles.cameraCircle}>
                      <Camera size={20} color="#525B68" />
                    </View>

                    <Text style={styles.photoLabel}>
                      Before
                    </Text>
                  </>
                )}
              </TouchableOpacity>

              {/* AFTER PHOTO */}
              <TouchableOpacity
                style={styles.photoBox}
                activeOpacity={0.8}
                onPress={() => pickPhoto("after")}
              >
                {afterPhoto ? (
                  <Image
                    source={{ uri: afterPhoto }}
                    style={styles.selectedPhoto}
                  />
                ) : (
                  <>
                    <View style={styles.cameraCircle}>
                      <Camera size={20} color="#525B68" />
                    </View>

                    <Text style={styles.photoLabel}>
                      After
                    </Text>
                  </>
                )}
              </TouchableOpacity>
            </View>

            {/* PARTS USED */}
            <Text style={styles.sectionTitle}>
              Parts Used
            </Text>

            <View style={styles.partSearchRow}>
              <View style={styles.searchBox}>
                <Search size={17} color="#52606F" />

                <TextInput
                  style={styles.partInput}
                  placeholder="Search or add parts..."
                  placeholderTextColor="#8993A0"
                  value={partSearch}
                  onChangeText={setPartSearch}
                  onSubmitEditing={addPart}
                />
              </View>

              <TouchableOpacity
                style={styles.addButton}
                onPress={addPart}
              >
                <Plus size={22} color="#263B80" />
              </TouchableOpacity>
            </View>

            {/* SELECTED PARTS */}
            <View style={styles.partsContainer}>
              {parts.map((part, index) => (
                <View key={`${part}-${index}`} style={styles.partChip}>
                  <Text style={styles.partChipText}>
                    {part}
                  </Text>

                  <TouchableOpacity
                    onPress={() => removePart(part)}
                  >
                    <X size={13} color="#687385" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>

            {/* JOB STATUS */}
            <Text style={styles.sectionTitle}>
              Job Status
            </Text>

            <View style={styles.statusContainer}>
              {statuses.map((item, index) => {
                const selected = status === item;

                return (
                  <TouchableOpacity
                    key={item}
                    style={[
                      styles.statusRow,
                      index === statuses.length - 1 &&
                        styles.lastStatusRow,
                    ]}
                    onPress={() => setStatus(item)}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        styles.statusLabel,
                        selected && styles.selectedStatusLabel,
                      ]}
                    >
                      {item}
                    </Text>

                    <View
                      style={[
                        styles.radioOuter,
                        selected && styles.radioSelected,
                      ]}
                    >
                      {selected && (
                        <View style={styles.radioInner} />
                      )}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>

          </ScrollView>

          {/* BOTTOM UPDATE BUTTON */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.updateButton}
              activeOpacity={0.85}
              onPress={handleUpdate}
            >
              <CheckCircle2 size={16} color="#FFFFFF" />

              <Text style={styles.updateButtonText}>
                Update Job Status
              </Text>
            </TouchableOpacity>
          </View>

        </View>
      </WaveBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F6F8FF",
  },

  container: {
    flex: 1,
  },

  header: {
    height: 65,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    gap: 15,
  },

  menuButton: {
    width: 28,
    alignItems: "center",
  },

  brandName: {
    flex: 1,
    fontSize: 17,
    fontWeight: "800",
    color: "#263B80",
  },

  profileButton: {
    width: 34,
    height: 34,
    borderRadius: 18,
    backgroundColor: "#E7EFFB",
    alignItems: "center",
    justifyContent: "center",
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 20,
  },

  titleContainer: {
    marginBottom: 32,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#20232A",
  },

  subtitle: {
    fontSize: 16,
    color: "#788395",
    marginTop: 4,
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#30343B",
    marginBottom: 12,
    marginTop: 4,
  },

  photoRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 32,
  },

  photoBox: {
    flex: 1,
    height: 105,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#B8C0CC",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.55)",
    overflow: "hidden",
  },

  cameraCircle: {
    width: 35,
    height: 35,
    borderRadius: 20,
    backgroundColor: "#E9EBEF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 5,
  },

  photoLabel: {
    fontSize: 10,
    color: "#454D59",
  },

  selectedPhoto: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  partSearchRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },

  searchBox: {
    flex: 1,
    height: 43,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#DDE2EA",
    backgroundColor: "#FFFFFF",
    gap: 8,
  },

  partInput: {
    flex: 1,
    fontSize: 12,
    color: "#30343B",
    paddingVertical: 0,
  },

  addButton: {
    width: 42,
    height: 42,
    backgroundColor: "#E5E7ED",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 3,
  },

  partsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7,
    marginBottom: 32,
    minHeight: 28,
  },

  partChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#D8DEE8",
    backgroundColor: "#F7F8FA",
  },

  partChipText: {
    fontSize: 10,
    color: "#485365",
  },

  statusContainer: {
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#DDE1E8",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 11,
    paddingVertical: 2,
    marginBottom: 15,
    elevation: 1,
  },

  statusRow: {
    height: 38,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F1F4",
  },

  lastStatusRow: {
    borderBottomWidth: 0,
  },

  statusLabel: {
    fontSize: 12,
    color: "#424A55",
  },

  selectedStatusLabel: {
    color: "#263B80",
    fontWeight: "600",
  },

  radioOuter: {
    width: 17,
    height: 17,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#C4CAD3",
    alignItems: "center",
    justifyContent: "center",
  },

  radioSelected: {
    borderColor: "#263B80",
  },

  radioInner: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#263B80",
  },

  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
    backgroundColor: "rgba(255,255,255,0.95)",
    borderTopWidth: 1,
    borderTopColor: "#EDF0F5",
  },

  updateButton: {
    height: 47,
    borderRadius: 28,
    backgroundColor: "#303A91",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  updateButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
});
