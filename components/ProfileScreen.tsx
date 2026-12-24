import React from "react";
import WaveBackground from "../components/WaveBackground";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  Briefcase,
  LogOut,
  Settings,
} from "lucide-react-native";

type ProfileScreenProps = {
  onBack?: () => void;
  onLogout?: () => void;
};

export default function ProfileScreen({
  onBack,
  onLogout,
}: ProfileScreenProps) {
  return (
    <View style={styles.screen}>
      <View style={styles.container}>
        {/* BACKGROUND WAVES */}
        <View pointerEvents="none" style={styles.waveBackground}>
          <WaveBackground />
        </View>
        <View style={styles.header}>
          <View>
            <Text style={styles.heading}>My Profile</Text>
            <Text style={styles.subtitle}>Technician information</Text>
          </View>

          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <ArrowLeft size={22} color="#263B80" />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scroll}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <User size={42} color="#263B80" />
            </View>

            <Text style={styles.name}>Technician Name</Text>
            <Text style={styles.role}>Field Technician</Text>

            <View style={styles.activeBadge}>
              <View style={styles.activeDot} />
              <Text style={styles.activeText}>Active</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Personal Information</Text>

          <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <User size={19} color="#263B80" />
              </View>
              <View style={styles.detailContent}>
                <Text style={styles.label}>Full Name</Text>
                <Text style={styles.value}>Technician Name</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Phone size={19} color="#263B80" />
              </View>
              <View style={styles.detailContent}>
                <Text style={styles.label}>Mobile Number</Text>
                <Text style={styles.value}>+91 9876543210</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Mail size={19} color="#263B80" />
              </View>
              <View style={styles.detailContent}>
                <Text style={styles.label}>Email Address</Text>
                <Text style={styles.value}>technician@example.com</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <MapPin size={19} color="#263B80" />
              </View>
              <View style={styles.detailContent}>
                <Text style={styles.label}>Address</Text>
                <Text style={styles.value}>Ahmedabad, Gujarat</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Briefcase size={19} color="#263B80" />
              </View>
              <View style={styles.detailContent}>
                <Text style={styles.label}>Employee Type</Text>
                <Text style={styles.value}>Technician</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.settingsButton}>
            <Settings size={20} color="#263B80" />
            <Text style={styles.settingsText}>Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={onLogout}
          >
            <LogOut size={20} color="#FFFFFF" />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>

          <Text style={styles.version}>
            Technician App • Version 1.0.0
          </Text>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    width: "100%",
    backgroundColor: "#FFFFFF",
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 15,
  },
  profileCard: {
    alignItems: "center",
    backgroundColor: "#F3F6FD",
    borderRadius: 16,
    padding: 22,
    marginBottom: 25,
  },
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 45,
    backgroundColor: "#E0E9FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  name: {
    fontSize: 19,
    fontWeight: "800",
    color: "#263B80",
  },
  role: {
    fontSize: 13,
    color: "#8491A5",
    marginTop: 4,
  },
  activeBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E4F5EA",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 12,
    gap: 6,
  },
  activeDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: "#16865B",
  },
  activeText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#16865B",
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#263B80",
    marginBottom: 12,
  },
detailsCard: {
  backgroundColor: "#FFFFFF",
  borderWidth: 1,
  borderColor: "#E8EDF5",
  borderRadius: 14,
  paddingHorizontal: 14,
  elevation: 2,
  shadowColor: "#7799BB",
  shadowOpacity: 0.06,
  shadowRadius: 5,
  shadowOffset: {
    width: 0,
    height: 2,
  },
},
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
  },
  detailIcon: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: "#EEF3FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  detailContent: {
    flex: 1,
  },
  label: {
    fontSize: 11,
    color: "#8491A5",
  },
  value: {
    fontSize: 13,
    fontWeight: "600",
    color: "#263B80",
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: "#EDF0F5",
  },
  settingsButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    borderWidth: 1,
    borderColor: "#DCE4F2",
    borderRadius: 12,
    padding: 14,
    marginTop: 20, 
  },
  settingsText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#263B80",
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    backgroundColor: "#D94B4B",
    borderRadius: 12,
    padding: 15,
    marginTop: 12,
  },
  logoutText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  version: {
    textAlign: "center",
    color: "#9AA6B6",
    fontSize: 11,
    marginTop: 22,
    marginBottom: 12,
  },
});