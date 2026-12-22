import WaveBackground from "./components/WaveBackground";
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import {
  Bell,
  Plus,
  ClipboardList,
  Clock,
  CheckCircle2,
  ArrowRight,
  Wrench,
} from "lucide-react-native"
type HomeScreenProps = {
  onNewComplaint: () => void;
};

export default function HomeScreen({
  onNewComplaint,
}: HomeScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* TOP WAVES */}
        <View pointerEvents="none" style={styles.topWave}>
          <Svg
            width="100%"
            height="100%"
            viewBox="0 0 350 125"
            preserveAspectRatio="none"
          >
            <Path
              d="M0 0 H350 V75 C260 65 220 25 170 0 Z"
              fill="#E7F5FF"
            />
            <Path
              d="M110 0 C180 20 220 80 350 110"
              stroke="#B9E2F8"
              strokeWidth={9}
              fill="none"
              opacity={0.65}
            />
            <Path
              d="M135 0 C200 30 250 80 350 105"
              stroke="#D0ECFC"
              strokeWidth={5}
              fill="none"
            />
          </Svg>
        </View>

        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* HEADER */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Hello, Rahul</Text>
              <Text style={styles.subtitle}>
                Welcome to Technician Portal
              </Text>
            </View>

            <TouchableOpacity style={styles.notificationButton}>
              <Bell size={23} color="#263B80" />
              <View style={styles.notificationDot} />
            </TouchableOpacity>
          </View>

          {/* NEW COMPLAINT CARD */}
          <View style={styles.createCard}>
            <View style={styles.createIcon}>
              <Plus size={27} color="#FFFFFF" />
            </View>

            <Text style={styles.createTitle}>
              New Complaint
            </Text>

            <Text style={styles.createDescription}>
              Create a new customer complaint
            </Text>

            <TouchableOpacity
              style={styles.createButton}
              onPress={onNewComplaint}
              activeOpacity={0.8}
            >
              <Text style={styles.createButtonText}>
                Create Complaint
              </Text>
              <ArrowRight size={17} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* TODAY'S TASKS */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Today's Tasks
            </Text>
            <Text style={styles.viewAll}>View All</Text>
          </View>

          {/* SUMMARY CARDS */}
          <View style={styles.summaryRow}>
            <View style={styles.summaryCard}>
              <View style={styles.summaryIcon}>
                <ClipboardList size={20} color="#303D91" />
              </View>
              <Text style={styles.summaryNumber}>3</Text>
              <Text style={styles.summaryLabel}>Total Tasks</Text>
            </View>

            <View style={styles.summaryCard}>
              <View style={[styles.summaryIcon, { backgroundColor: "#FFF3DC" }]}>
                <Clock size={20} color="#D99A24" />
              </View>
              <Text style={styles.summaryNumber}>1</Text>
              <Text style={styles.summaryLabel}>Pending</Text>
            </View>

            <View style={styles.summaryCard}>
              <View style={[styles.summaryIcon, { backgroundColor: "#E4F6EC" }]}>
                <CheckCircle2 size={20} color="#16865B" />
              </View>
              <Text style={styles.summaryNumber}>1</Text>
              <Text style={styles.summaryLabel}>Resolved</Text>
            </View>
          </View>

          {/* QUICK ACTIONS */}
          <Text style={styles.sectionTitle}>
            Quick Actions
          </Text>

          <View style={styles.quickActionCard}>
            <View style={styles.quickIcon}>
              <Wrench size={22} color="#303D91" />
            </View>

            <View style={styles.quickText}>
              <Text style={styles.quickTitle}>
                My Tasks
              </Text>
              <Text style={styles.quickDescription}>
                Check your assigned complaints
              </Text>
            </View>

            <ArrowRight size={20} color="#8996A9" />
          </View>

          <View style={styles.quickActionCard}>
            <View style={[styles.quickIcon, { backgroundColor: "#E5F6EC" }]}>
              <ClipboardList size={22} color="#16865B" />
            </View>

            <View style={styles.quickText}>
              <Text style={styles.quickTitle}>
                Task History
              </Text>
              <Text style={styles.quickDescription}>
                View your previous work
              </Text>
            </View>

            <ArrowRight size={20} color="#8996A9" />
          </View>
        </ScrollView>

        {/* BOTTOM WAVES */}
        <View pointerEvents="none" style={styles.bottomWave}>
          <Svg
            width="100%"
            height="100%"
            viewBox="0 0 350 100"
            preserveAspectRatio="none"
          >
            <Path
              d="M0 65 C100 35 160 15 240 30 C290 40 320 30 350 25 V100 H0 Z"
              fill="#DDF1FC"
            />
            <Path
              d="M0 75 C100 45 170 15 250 28 C300 35 325 30 350 20"
              stroke="#8BC8EF"
              strokeWidth={5}
              fill="none"
              opacity={0.8}
            />
          </Svg>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F1F6FF",
  },
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    marginHorizontal: 12,
    marginVertical: 8,
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E4EDF7",
    elevation: 4,
  },
  topWave: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 125,
  },
  content: {
    flex: 1,
    zIndex: 1,
    paddingHorizontal: 18,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 22,
    marginBottom: 28,
  },
  greeting: {
    fontSize: 27,
    fontWeight: "800",
    color: "#263B80",
  },
  subtitle: {
    fontSize: 13,
    color: "#71819A",
    marginTop: 5,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 23,
    backgroundColor: "#F1F6FC",
    alignItems: "center",
    justifyContent: "center",
  },
  notificationDot: {
    position: "absolute",
    top: 9,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: "#E05252",
  },
  createCard: {
    backgroundColor: "#303D91",
    borderRadius: 18,
    padding: 20,
    marginBottom: 27,
    elevation: 3,
  },
  createIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: "#5265C1",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
  createTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  createDescription: {
    fontSize: 13,
    color: "#DDE5FF",
    marginTop: 7,
    marginBottom: 19,
  },
  createButton: {
    height: 43,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  createButtonText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#303D91",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#263B80",
    marginBottom: 15,
  },
  viewAll: {
    fontSize: 12,
    fontWeight: "700",
    color: "#5265B5",
  },
  summaryRow: {
    flexDirection: "row",
    gap: 9,
    marginBottom: 28,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#E8EDF5",
    padding: 11,
    elevation: 2,
  },
  summaryIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: "#EEF1FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  summaryNumber: {
    fontSize: 22,
    fontWeight: "800",
    color: "#263B80",
  },
  summaryLabel: {
    fontSize: 10,
    color: "#8794A8",
    marginTop: 3,
  },
  quickActionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#E8EDF5",
    padding: 13,
    marginBottom: 11,
  },
  quickIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#EEF1FF",
    alignItems: "center",
    justifyContent: "center",
  },
  quickText: {
    flex: 1,
    marginLeft: 12,
  },
  quickTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#263B80",
  },
  quickDescription: {
    fontSize: 11,
    color: "#8794A8",
    marginTop: 4,
  },
  bottomWave: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 65,
    zIndex: 0,
  },
});
