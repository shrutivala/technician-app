
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import {
  ArrowLeft,
  Search,
  CheckCircle2,
  Clock,
  Package,
  ClipboardList,
  CalendarDays,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type JobStatus = "Resolved" | "Pending" | "In Progress";

type JobUpdate = {
  id: string;
  customer: string;
  address: string;
  jobType: string;
  status: JobStatus;
  date: string;
  description: string;
};

type UpdatesScreenProps = {
  onBack?: () => void;
};

const sampleUpdates: JobUpdate[] = [
  {
    id: "JOB-001",
    customer: "Rahul Patel",
    address: "Satellite, Ahmedabad",
    jobType: "Installation",
    status: "Resolved",
    date: "04 Dec 2026",
    description: "Installation completed successfully",
  },
  {
    id: "JOB-002",
    customer: "Amit Shah",
    address: "Maninagar, Ahmedabad",
    jobType: "Repair",
    status: "Pending",
    date: "04 Dec 2026",
    description: "Waiting for spare parts",
  },
  {
    id: "JOB-003",
    customer: "Karan Joshi",
    address: "Nikol, Ahmedabad",
    jobType: "Service",
    status: "In Progress",
    date: "03 Dec 2026",
    description: "Technician is working on the complaint",
  },
  {
    id: "JOB-004",
    customer: "Mehul Desai",
    address: "Bopal, Ahmedabad",
    jobType: "Repair",
    status: "Resolved",
    date: "02 Dec 2026",
    description: "Repair completed successfully",
  },
];

export default function UpdatesScreen({
  onBack,
}: UpdatesScreenProps) {
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filteredUpdates = useMemo(() => {
    return sampleUpdates.filter((job) => {
      const matchesSearch =
        job.customer.toLowerCase().includes(search.toLowerCase()) ||
        job.id.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        selectedFilter === "All" ||
        job.status === selectedFilter;

      return matchesSearch && matchesFilter;
    });
  }, [search, selectedFilter]);

  const total = sampleUpdates.length;
  const completed = sampleUpdates.filter(
    (job) => job.status === "Resolved"
  ).length;
  const pending = sampleUpdates.filter(
    (job) => job.status === "Pending"
  ).length;

  const getStatusColor = (status: JobStatus) => {
    switch (status) {
      case "Resolved":
        return "#219653";
      case "Pending":
        return "#D98924";
      default:
        return "#287DBB";
    }
  };

  const getStatusBackground = (status: JobStatus) => {
    switch (status) {
      case "Resolved":
        return "#E8F7ED";
      case "Pending":
        return "#FFF4E5";
      default:
        return "#EAF4FF";
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        backgroundColor="#F1F6FF"
        barStyle="dark-content"
      />

      <View style={styles.container}>
        {/* TOP WAVE */}
        <View pointerEvents="none" style={styles.topWave}>
          <Svg
            width="100%"
            height="100%"
            viewBox="0 0 350 130"
            preserveAspectRatio="none"
          >
            <Path
              d="M0 0 H350 V75 C260 65 220 25 170 0 Z"
              fill="#E7F5FF"
            />
            <Path
              d="M110 0 C180 20 220 80 350 110"
              stroke="#B9E2F8"
              strokeWidth={8}
              fill="none"
            />
          </Svg>
        </View>

        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
          >
            <ArrowLeft size={21} color="#123B8A" />
          </TouchableOpacity>

          <View style={styles.headerText}>
            <Text style={styles.title}>Job Updates</Text>
            <Text style={styles.subtitle}>
              Track your work progress
            </Text>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* SUMMARY */}
          <Text style={styles.sectionTitle}>
            Overview
          </Text>

          <View style={styles.summaryRow}>
            <View style={styles.summaryCard}>
              <ClipboardList size={23} color="#287DBB" />
              <Text style={styles.summaryNumber}>{total}</Text>
              <Text style={styles.summaryLabel}>Total Jobs</Text>
            </View>

            <View style={styles.summaryCard}>
              <CheckCircle2 size={23} color="#219653" />
              <Text style={styles.summaryNumber}>{completed}</Text>
              <Text style={styles.summaryLabel}>Completed</Text>
            </View>

            <View style={styles.summaryCard}>
              <Clock size={23} color="#D98924" />
              <Text style={styles.summaryNumber}>{pending}</Text>
              <Text style={styles.summaryLabel}>Pending</Text>
            </View>
          </View>

          {/* SEARCH */}
          <View style={styles.searchBox}>
            <Search size={19} color="#7890AC" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search customer or job ID..."
              placeholderTextColor="#94A3B8"
              value={search}
              onChangeText={setSearch}
            />
          </View>

          {/* FILTERS */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterContainer}
          >
            {["All", "Resolved", "Pending", "In Progress"].map(
              (filter) => (
                <TouchableOpacity
                  key={filter}
                  style={[
                    styles.filterButton,
                    selectedFilter === filter &&
                      styles.activeFilter,
                  ]}
                  onPress={() => setSelectedFilter(filter)}
                >
                  <Text
                    style={[
                      styles.filterText,
                      selectedFilter === filter &&
                        styles.activeFilterText,
                    ]}
                  >
                    {filter}
                  </Text>
                </TouchableOpacity>
              )
            )}
          </ScrollView>

          {/* RECENT UPDATES */}
          <View style={styles.listHeader}>
            <Text style={styles.sectionTitle}>
              Recent Updates
            </Text>
            <Text style={styles.countText}>
              {filteredUpdates.length} Jobs
            </Text>
          </View>

          {filteredUpdates.length === 0 ? (
            <View style={styles.emptyState}>
              <ClipboardList size={35} color="#94A3B8" />
              <Text style={styles.emptyTitle}>
                No updates found
              </Text>
              <Text style={styles.emptySubtitle}>
                Try another search or filter
              </Text>
            </View>
          ) : (
            filteredUpdates.map((job) => (
              <View key={job.id} style={styles.jobCard}>
                <View style={styles.jobTopRow}>
                  <View style={styles.jobIcon}>
                    <Package size={20} color="#287DBB" />
                  </View>

                  <View style={styles.jobInfo}>
                    <Text style={styles.customerName}>
                      {job.customer}
                    </Text>
                    <Text style={styles.jobId}>
                      {job.id} · {job.jobType}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.statusBadge,
                      {
                        backgroundColor: getStatusBackground(
                          job.status
                        ),
                      },
                    ]}
                  >
                    <Text
                      style={{
                        color: getStatusColor(job.status),
                        fontSize: 10,
                        fontWeight: "700",
                      }}
                    >
                      {job.status}
                    </Text>
                  </View>
                </View>

                <Text style={styles.description}>
                  {job.description}
                </Text>

                <View style={styles.jobFooter}>
                  <Text style={styles.address}>
                    {job.address}
                  </Text>

                  <View style={styles.dateRow}>
                    <CalendarDays
                      size={13}
                      color="#8294AA"
                    />
                    <Text style={styles.dateText}>
                      {job.date}
                    </Text>
                  </View>
                </View>
              </View>
            ))
          )}

          <View style={{ height: 25 }} />
        </ScrollView>

        {/* BOTTOM WAVE */}
        <View
          pointerEvents="none"
          style={styles.bottomWave}
        >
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
    backgroundColor: "#FFFFFF",
  },
  container: {
    flex: 1,
    backgroundColor: "#F1F6FF",
    position: "relative",
  },
  topWave: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 130,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 18,
    zIndex: 1,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 22,
    backgroundColor: "#EEF1FA",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E0E5F2",
  },
  headerText: {
    marginLeft: 13,
  },
  title: {
    fontSize: 21,
    fontWeight: "800",
    color: "#12357D",
  },
  subtitle: {
    fontSize: 12,
    color: "#7C91AE",
    marginTop: 3,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 25,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#183C83",
    marginBottom: 13,
  },
  summaryRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 22,
  },
  summaryCard: {
    flex: 1,
    minHeight: 112,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 12,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
    shadowColor: "#7799BB",
    shadowOpacity: 0.08,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  summaryNumber: {
    fontSize: 23,
    fontWeight: "800",
    color: "#183C83",
    marginTop: 5,
  },
  summaryLabel: {
    fontSize: 10,
    color: "#8294AA",
    marginTop: 3,
    fontWeight: "600",
  },
  searchBox: {
    height: 46,
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: "#E1EAF4",
    marginBottom: 15,
  },
  searchInput: {
    flex: 1,
    marginLeft: 9,
    fontSize: 12,
    color: "#183C83",
  },
  filterContainer: {
    gap: 8,
    paddingBottom: 20,
  },
  filterButton: {
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9F3",
  },
  activeFilter: {
    backgroundColor: "#287DBB",
    borderColor: "#287DBB",
  },
  filterText: {
    fontSize: 11,
    color: "#647B98",
    fontWeight: "700",
  },
  activeFilterText: {
    color: "#FFFFFF",
  },
  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
  },
  countText: {
    fontSize: 11,
    color: "#8294AA",
    fontWeight: "600",
  },
  jobCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E7EEF6",
    elevation: 2,
    shadowColor: "#7799BB",
    shadowOpacity: 0.06,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  jobTopRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  jobIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: "#EAF4FF",
    alignItems: "center",
    justifyContent: "center",
  },
  jobInfo: {
    flex: 1,
    marginLeft: 10,
  },
  customerName: {
    fontSize: 13,
    fontWeight: "800",
    color: "#183C83",
  },
  jobId: {
    fontSize: 10,
    color: "#8294AA",
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 15,
  },
  description: {
    fontSize: 11,
    color: "#647B98",
    marginTop: 13,
    lineHeight: 17,
  },
  jobFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#EFF3F8",
    marginTop: 12,
    paddingTop: 10,
    gap: 8,
  },
  address: {
    flex: 1,
    fontSize: 10,
    color: "#8294AA",
  },
  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  dateText: {
    fontSize: 9,
    color: "#8294AA",
  },
  emptyState: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 30,
    alignItems: "center",
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#183C83",
    marginTop: 10,
  },
  emptySubtitle: {
    fontSize: 11,
    color: "#8294AA",
    marginTop: 5,
  },
  bottomWave: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 75,
    zIndex: -1,
  },
  container: {
    flex: 1,
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E4EDF7",
    overflow: "hidden",

    elevation: 5,
    shadowColor: "#7799BB",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
});
