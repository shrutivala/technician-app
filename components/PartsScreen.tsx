import React, { useMemo, useState } from "react";
import WaveBackground from "../components/WaveBackground";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

import {
  ArrowLeft,
  Search,
  Package,
  CheckCircle,
  AlertCircle,
  Import,
} from "lucide-react-native";

type PartsScreenProps = {
  onBack?: () => void;
};

type Part = {
  id: string;
  name: string;
  code: string;
  quantity: number;
};

const sampleParts: Part[] = [
  { id: "1", name: "Compressor", code: "PRT-001", quantity: 12 },
  { id: "2", name: "Cooling Fan", code: "PRT-002", quantity: 8 },
  { id: "3", name: "PCB Board", code: "PRT-003", quantity: 0 },
  { id: "4", name: "Temperature Sensor", code: "PRT-004", quantity: 5 },
];

export default function PartsScreen({ onBack }: PartsScreenProps) {
  const [searchText, setSearchText] = useState("");

  const filteredParts = useMemo(() => {
    const search = searchText.toLowerCase();

    return sampleParts.filter(
      (part) =>
        part.name.toLowerCase().includes(search) ||
        part.code.toLowerCase().includes(search)
    );
  }, [searchText]);

  return (
    <View style={styles.screen}>
      <View style={styles.container}>
        {/* BACKGROUND WAVES */}
        <View pointerEvents="none" style={styles.waveBackground}>
          <WaveBackground />
        </View>
        <View style={styles.header}>
          <View>
            <Text style={styles.heading}>Parts</Text>
            <Text style={styles.subtitle}>Spare parts inventory</Text>
          </View>

          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <ArrowLeft size={22} color="#263B80" />
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <Search size={20} color="#8A97AA" />

          <TextInput
            style={styles.searchInput}
            placeholder="Search parts..."
            placeholderTextColor="#9AA6B6"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
        <View style={styles.summaryCard}>
          <Package size={28} color="#FFFFFF" />
          <View>
            <Text style={styles.summaryNumber}>{sampleParts.length}</Text>
            <Text style={styles.summaryLabel}>Total Parts</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Available Parts</Text>

        <ScrollView
          style={styles.list}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        >
          {filteredParts.length > 0 ? (
            filteredParts.map((part) => (
              <View key={part.id} style={styles.partCard}>
                <View style={styles.partIcon}>
                  <Package size={23} color="#263B80" />
                </View>

                <View style={styles.partDetails}>
                  <Text style={styles.partName}>{part.name}</Text>
                  <Text style={styles.partCode}>{part.code}</Text>

                  <View style={styles.stockRow}>
                    {part.quantity > 0 ? (
                      <CheckCircle size={14} color="#16865B" />
                    ) : (
                      <AlertCircle size={14} color="#D94B4B" />
                    )}

                    <Text
                      style={[
                        styles.stockText,
                        { color: part.quantity > 0 ? "#16865B" : "#D94B4B" },
                      ]}
                    >
                      {part.quantity > 0
                        ? `${part.quantity} in stock`
                        : "Out of stock"}
                    </Text>
                  </View>
                </View>
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>No parts found</Text>
          )}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    width: "100%",
    backgroundColor: "#F1F6FF",
  },
  container: {
    flex: 1,
    width: "100%",
    backgroundColor: "#F1F6FF",
    padding: 18,
    position: "relative",
    overflow: "hidden",
  },

  waveBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },
  heading: {
    fontSize: 26,
    fontWeight: "800",
    color: "#263B80",
  },
  subtitle: {
    fontSize: 13,
    color: "#71819A",
    marginTop: 3,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 22,
    backgroundColor: "#EEF1FA",
    justifyContent: "center",
    alignItems: "center",
  },
  searchContainer: {
    height: 49,
    borderRadius: 12,
    backgroundColor: "#F1F6FF",
    borderWidth: 1,
    borderColor: "#E6EBF3",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    marginBottom: 18,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#263B80",
    marginLeft: 9,
  },
  summaryCard: {
    backgroundColor: "#263B80",
    borderRadius: 15,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginBottom: 24,
  },
  summaryNumber: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "800",
  },
  summaryLabel: {
    color: "#DCE7FF",
    fontSize: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#263B80",
    marginBottom: 12,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 15,
  },
  partCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F6FF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E8EDF5",
    padding: 14,
    marginBottom: 12,
  },
  partIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#EEF3FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },
  partDetails: {
    flex: 1,
  },
  partName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#263B80",
  },
  partCode: {
    fontSize: 11,
    color: "#8491A5",
    marginTop: 3,
  },
  stockRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 7,
  },
  stockText: {
    fontSize: 11,
    fontWeight: "600",
  },
  emptyText: {
    textAlign: "center",
    color: "#8491A5",
    marginTop: 35,
  },
});