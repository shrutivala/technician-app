import HomeScreen from "./HomeScreen";
import { Alert } from "react-native";


import ProfileScreen from "./ProfileScreen";
import PartsScreen from "./PartsScreen";
import UpdatesScreen from "./UpdateScreen";
import React, { useMemo, useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Linking,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import Svg, { Path } from "react-native-svg";

import {
  ArrowLeft,
  Search,
  SlidersHorizontal,
  ChevronRight,
  ClipboardList,
  Bell,
  Package,
  User,
  PhoneCall,
  MapPin,
  House,
} from "lucide-react-native";

type TaskStatus = "Assigned" | "In Progress" | "Resolved";

type Task = {
  id: string;
  customer: string;
  mobile: string;
  residenceMobile: string;
  address: string;
  type: string;
  priority: "High" | "Medium" | "Low";
  status: TaskStatus;
};

type DashboardScreenProps = {
  onBack: () => void;
  onLogout?: () => void;
  onTaskPress?: (task: Task) => void;
};

const sampleTasks: Task[] = [
  {
    id: "CMP-1024",
    customer: "Rahul Patel",
    address: "Satellite, Ahmedabad",
    mobile: "9876543211",
    residenceMobile: "07912345678",
    type: "Repair",
    priority: "High",
    status: "Assigned",
  },
  {
    id: "CMP-1025",
    customer: "Amit Shah",
    address: "Maninagar, Ahmedabad",
    mobile: "9876543212",
    residenceMobile: "07912345678",
    type: "Installation",
    priority: "Medium",
    status: "In Progress",
  },
  {
    id: "CMP-1026",
    customer: "Karan Joshi",
    address: "Bopal, Ahmedabad",
    mobile: "9876543212",
    residenceMobile: "07912345678",
    type: "Service",
    priority: "Low",
    status: "Resolved",
  },
];

const filters: ("All" | TaskStatus)[] = [
  "All",
  "Assigned",
  "In Progress",
  "Resolved",
];

type ActiveTab = "Tasks" | "Updates" | "Home" | "Parts" | "Profile";

function BottomNavigation({
  activeScreen,
  onChange,
}: {
  activeScreen: ActiveTab;
  onChange: (screen: ActiveTab) => void;
}) {
  return (
    <View style={styles.bottomNavigation}>
      <TouchableOpacity style={styles.navItem} onPress={() => onChange("Tasks")} activeOpacity={0.7}>
        <ClipboardList size={21} color={activeScreen === "Tasks" ? "#303D91" : "#9AA6B6"} />
        <Text style={activeScreen === "Tasks" ? styles.activeNavText : styles.navText}>Tasks</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.navItem} onPress={() => onChange("Updates")} activeOpacity={0.7}>
        <Bell size={21} color={activeScreen === "Updates" ? "#303D91" : "#9AA6B6"} />
        <Text style={activeScreen === "Updates" ? styles.activeNavText : styles.navText}>Updates</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.homeNavItem} onPress={() => onChange("Home")} activeOpacity={0.8}>
        <House size={22} color="#FFFFFF" />
        <Text style={styles.homeNavText}>Home</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.navItem} onPress={() => onChange("Parts")} activeOpacity={0.7}>
        <Package size={21} color={activeScreen === "Parts" ? "#303D91" : "#9AA6B6"} />
        <Text style={activeScreen === "Parts" ? styles.activeNavText : styles.navText}>Parts</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.navItem} onPress={() => onChange("Profile")} activeOpacity={0.7}>
        <User size={21} color={activeScreen === "Profile" ? "#303D91" : "#9AA6B6"} />
        <Text style={activeScreen === "Profile" ? styles.activeNavText : styles.navText}>Profile</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function DashboardScreen({
  onBack,
  onLogout,
  onTaskPress,
}: DashboardScreenProps) {
const [activeScreen, setActiveScreen] = useState<ActiveTab>("Tasks");

  const [activeFilter, setActiveFilter] = useState<
    "All" | TaskStatus
  >("All");
  const [searchText, setSearchText] = useState("");
const openMap = (address: string) => {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  Linking.openURL(mapUrl).catch((error) => {
    console.log("Unable to open Google Maps:", error);
  });
};
const openDialer = (mobile: string) => {
  Linking.openURL(`tel:${mobile}`).catch((error) => {
    console.log("Unable to open dialer:", error);
  });
};

  const filteredTasks = useMemo(() => {
    return sampleTasks.filter((task) => {
      const matchesFilter =
        activeFilter === "All" ||
        task.status === activeFilter;

      const search = searchText.toLowerCase();

      const matchesSearch =
        task.id.toLowerCase().includes(search) ||
        task.customer.toLowerCase().includes(search) ||
        task.address.toLowerCase().includes(search) ||
        task.mobile.includes(search);
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchText]);

  const getPriorityStyle = (priority: Task["priority"]) => {
    switch (priority) {
      case "High":
        return styles.highPriority;
      case "Medium":
        return styles.mediumPriority;
      default:
        return styles.lowPriority;
    }
  };

  const getStatusStyle = (status: TaskStatus) => {
    switch (status) {
      case "Assigned":
        return styles.assignedStatus;
      case "In Progress":
        return styles.progressStatus;
      default:
        return styles.resolvedStatus;
    }
  };

  // Other tabs keep the same bottom navigation visible.
  if (
    activeScreen === "Updates" ||
    activeScreen === "Parts" ||
    activeScreen === "Profile" ||
    activeScreen === "Home"
  ) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar
          backgroundColor="#F1F6FF"
          barStyle="dark-content"
        />

        <View style={styles.tabScreenContainer}>
          <View style={styles.tabContent}>
  {activeScreen === "Home" && (
    <HomeScreen />
  )}

  {activeScreen === "Updates" && (
    <UpdatesScreen
      onBack={() => setActiveScreen("Tasks")}
    />
  )}

  {activeScreen === "Parts" && (
    <PartsScreen
      onBack={() => setActiveScreen("Tasks")}
    />
  )}

  {activeScreen === "Profile" && (
    <ProfileScreen
      onBack={() => setActiveScreen("Tasks")}
      onLogout={onLogout}
    />
  )}
</View>

          <BottomNavigation
            activeScreen={activeScreen}
            onChange={setActiveScreen}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        backgroundColor="#F1F6FF"
        barStyle="dark-content"
      />

      <View style={styles.screen}>
        <View style={styles.dashboardCard}>

          {/* TOP WAVES */}

          <View
            pointerEvents="none"
            style={styles.topWave}
          >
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

              <Path
                d="M0 85 C55 35 100 20 145 0"
                stroke="#E1F1FC"
                strokeWidth={2}
                fill="none"
              />
            </Svg>
          </View>

          {/* DASHBOARD CONTENT */}

          <View style={styles.dashboardContent}>

            {/* HEADER */}

            <View style={styles.header}>
              <View>
                <Text style={styles.heading}>
                  My Tasks
                </Text>

                <Text style={styles.subtitle}>
                  તમારી ફરિયાદો
                </Text>
              </View>

              <View style={styles.headerActions}>
                <TouchableOpacity
                  style={styles.notificationButton}
                  onPress={() => {}}
                >
                  <Bell size={21} color="#263B80" />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.backButton}
                  onPress={onBack}
                >
                  <ArrowLeft size={22} color="#263B80" />
                </TouchableOpacity>
              </View>
            </View>

            {/* SEARCH */}

            <View style={styles.searchContainer}>
              <Search size={20} color="#8A97AA" />

              <TextInput
                style={styles.searchInput}
                placeholder="Search tasks..."
                placeholderTextColor="#9AA6B6"
                value={searchText}
                onChangeText={setSearchText}
              />

              <TouchableOpacity style={styles.filterIcon}>
                <SlidersHorizontal
                  size={20}
                  color="#263B80"
                />
              </TouchableOpacity>
            </View>

            {/* FILTER TABS */}

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.filterScroll}
              contentContainerStyle={styles.filterContainer}
            >
              {filters.map((filter) => (
                <TouchableOpacity
                  key={filter}
                  style={[
                    styles.filterButton,
                    activeFilter === filter &&
                      styles.activeFilterButton,
                  ]}
                  onPress={() => setActiveFilter(filter)}
                >
                  <Text
                    style={[
                      styles.filterText,
                      activeFilter === filter &&
                        styles.activeFilterText,
                    ]}
                  >
                    {filter}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* TASK COUNT */}

            <View style={styles.taskHeading}>
              <Text style={styles.taskTitle}>
                Today's Tasks
              </Text>

              <Text style={styles.taskCount}>
                {filteredTasks.length} Tasks
              </Text>
            </View>

            {/* TASK LIST */}

            <ScrollView
              style={styles.taskList}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.taskListContent}
            >
              {filteredTasks.length > 0 ? (
                filteredTasks.map((task) => (
                  <TouchableOpacity
                    key={task.id}
                    style={styles.taskCard}
                    activeOpacity={0.8}
                    onPress={() => onTaskPress?.(task)}
                  >
                    <View style={styles.taskTopRow}>
                      <Text style={styles.taskId}>
                        {task.id}
                      </Text>

                      <View
                        style={[
                          styles.priorityBadge,
                          getPriorityStyle(task.priority),
                        ]}
                      >
                        <Text style={styles.priorityText}>
                          {task.priority}
                        </Text>
                      </View>
                    </View>

                 <Text style={styles.customerName}>
  {task.customer}
</Text>

{/* Address with Map and Call */}
<View style={styles.addressCallRow}>
  <TouchableOpacity
    style={styles.addressButton}
    activeOpacity={0.7}
    onPress={() => openMap(task.address)}
  >
    <MapPin size={16} color="#E05252" />

    <Text style={styles.infoText}>
      {task.address}
    </Text>
  </TouchableOpacity>

  {/* Personal Mobile Call */}
  <TouchableOpacity
    style={styles.callButton}
    activeOpacity={0.7}
    onPress={() => openDialer(task.mobile)}
  >
    <PhoneCall size={18} color="#FFFFFF" />
  </TouchableOpacity>

  {/* Residence Number Call */}
  <TouchableOpacity
    style={styles.homeCallButton}
    activeOpacity={0.7}
    onPress={() => openDialer(task.residenceMobile)}
  >
    <House size={17} color="#FFFFFF" />
    <PhoneCall
      size={10}
      color="#FFFFFF"
      style={styles.smallPhoneIcon}
    />
  </TouchableOpacity>
</View>
                    

                    <View style={styles.taskBottomRow}>
                      <View style={styles.taskType}>
                        <Text style={styles.taskTypeText}>
                          {task.type}
                        </Text>
                      </View>

                      <View
                        style={[
                          styles.statusBadge,
                          getStatusStyle(task.status),
                        ]}
                      >
                        <Text style={styles.statusText}>
                          {task.status}
                        </Text>
                      </View>

                      <ChevronRight
                        size={19}
                        color="#8A97AA"
                      />
                    </View>
                  </TouchableOpacity>
                ))
              ) : (
                <View style={styles.emptyContainer}>
                  <ClipboardList
                    size={42}
                    color="#A5B4C8"
                  />

                  <Text style={styles.emptyText}>
                    No tasks found
                  </Text>
                </View>
              )}
            </ScrollView>

            {/* BOTTOM NAVIGATION */}
            <BottomNavigation
              activeScreen={activeScreen}
              onChange={setActiveScreen}
            />

          </View>

          {/* BOTTOM WAVES */}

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
                opacity={0.8}
              />

              <Path
                d="M0 90 C100 55 170 35 240 40 C290 45 320 35 350 30"
                stroke="#C2E7FA"
                strokeWidth={4}
                fill="none"
              />
            </Svg>
          </View>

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

  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  dashboardCard: {
    flex: 1,
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#FFFFFF",
    position: "relative",
    overflow: "hidden",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E4EDF7",
    elevation: 5,
    shadowColor: "#7799BB",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },

  topWave: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 125,
    zIndex: 0,
  },

  bottomWave: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    zIndex: 0,
  },

  dashboardContent: {
    flex: 1,
    zIndex: 1,
    paddingHorizontal: 18,
    paddingTop: 15,
    paddingBottom: 8,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 22,
    minHeight: 55,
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

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 22,
    backgroundColor: "#F1F6FC",
    justifyContent: "center",
    alignItems: "center",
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

  searchContainer: {
    height: 49,
    borderRadius: 12,
    backgroundColor: "#F7F9FD",
    borderWidth: 1,
    borderColor: "#E6EBF3",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    marginBottom: 17,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#263B80",
    marginLeft: 9,
    paddingVertical: 0,
  },

  filterIcon: {
    padding: 5,
  },

  filterScroll: {
    flexGrow: 0,
    marginBottom: 20,
  },

  filterContainer: {
    flexDirection: "row",
    gap: 9,
  },

  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: "#F1F4F9",
    borderWidth: 1,
    borderColor: "#E8ECF3",
  },

  activeFilterButton: {
    backgroundColor: "#263B80",
    borderColor: "#263B80",
  },

  filterText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#71819A",
  },

  activeFilterText: {
    color: "#FFFFFF",
  },

  taskHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  taskTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#263B80",
  },

  taskCount: {
    fontSize: 12,
    color: "#8794A8",
  },

  taskList: {
    flex: 1,
  },

  taskListContent: {
    paddingBottom: 15,
  },

  taskCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E8EDF5",
    elevation: 2,
    shadowColor: "#7B8DAA",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.07,
    shadowRadius: 5,
  },

  taskTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 9,
  },

  taskId: {
    fontSize: 12,
    color: "#8290A5",
    fontWeight: "600",
  },

  priorityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },

  highPriority: {
    backgroundColor: "#FDE8E8",
  },

  mediumPriority: {
    backgroundColor: "#FFF3D9",
  },

  lowPriority: {
    backgroundColor: "#E7F6EC",
  },

  priorityText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#48566B",
  },

  customerName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#263B80",
    marginBottom: 5,
  },

  address: {
    fontSize: 12,
    color: "#8491A5",
    marginBottom: 13,
  },

  taskBottomRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  taskType: {
    backgroundColor: "#EFF4FC",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },

  taskTypeText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#526A9B",
  },

  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },

  assignedStatus: {
    backgroundColor: "#E9F0FF",
  },

  progressStatus: {
    backgroundColor: "#FFF2D9",
  },

  resolvedStatus: {
    backgroundColor: "#E4F5EA",
  },

  statusText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#526A9B",
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 50,
  },

  emptyText: {
    marginTop: 12,
    fontSize: 14,
    color: "#8491A5",
  },

  tabScreenContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  tabContent: {
    flex: 1,
  },

  bottomNavigation: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 5,
    paddingTop: 9,
    paddingBottom: 8,
    minHeight: 70,
    borderTopWidth: 1,
    borderTopColor: "#EDF0F5",
    backgroundColor: "#FFFFFF",
  },

  navItem: {
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    flex: 1,
    minHeight: 50,
  },

  activeNavText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#303D91",
  },

  navText: {
    fontSize: 10,
    color: "#9AA6B6",
  },

  homeNavItem: {
    flex: 1,
    height: 54,
    marginHorizontal: 3,
    borderRadius: 25,
    backgroundColor: "#303D91",
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },

  homeNavText: {
    fontSize: 10,
    color: "#FFFFFF",
    fontWeight: "700",
  },
  infoRow: {
  flexDirection: "row",
  alignItems: "center",
  marginTop: 5,
  marginBottom: 5,
  gap: 7,
},

infoText: {
  fontSize: 12,
  color: "#8491A5",
  flexShrink: 1,
},
addressCallRow: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  marginTop: 5,
  marginBottom: 10,
},

addressButton: {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  gap: 7,
  marginRight: 10,
},

callButton: {
  width: 38,
  height: 38,
  borderRadius: 20,
  backgroundColor: "#263B80",
  justifyContent: "center",
  alignItems: "center",
  elevation: 3,
},

homeCallButton: {
  width: 38,
  height: 38,
  borderRadius: 20,
  backgroundColor: "#16865B",
  justifyContent: "center",
  alignItems: "center",
  marginLeft: 7,
  elevation: 3,
},

smallPhoneIcon: {
  position: "absolute",
  bottom: 7,
  right: 7,
},
});
