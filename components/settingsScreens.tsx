import React, { useState } from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Switch,
  Alert,
  useColorScheme,
} from "react-native";

import {
  ArrowLeft,
  User,
  Shield,
  Palette,
  Bell,
  Lock,
  HelpCircle,
  LogOut,
  ChevronRight,
  Volume2,
  Globe,
  Accessibility,
  Info,
  CreditCard,
  Mail,
} from "lucide-react-native";

import type { DeviceInfo } from "../services/auth.api";

type ThemeMode = "light" | "dark" | "system";
type AppLanguage = "en" | "gu" | "hi";

type Props = {
  onBack: () => void;
  onLogout: () => void;
  username: string;
  deviceInfo: DeviceInfo | null;
  themeMode: ThemeMode;
  language: AppLanguage;
  onThemeChange: (value: ThemeMode) => void;
  onLanguageChange: (value: AppLanguage) => void;
};

type DetailItem = {
  title: string;
  subtitle: string;
  type?: "toggle" | "action" | "info";
  key?: string;
};

const BLUE = "#287DBB";

const settingsDetails: Record<string, DetailItem[]> = {
  "Personal Details": [
    {
      title: "Username",
      subtitle: "Your registered username",
      type: "info",
      key: "username",
    },
    {
      title: "Email Address",
      subtitle: "Email address is not available",
      type: "info",
    },
    {
      title: "Phone Number",
      subtitle: "Phone number is not available",
      type: "info",
    },
    {
      title: "Edit Profile",
      subtitle: "Update your personal information",
      type: "action",
    },
  ],

  "Security & Login": [
    {
      title: "Change Password",
      subtitle: "Update your account password",
      type: "action",
    },
    {
      title: "Two-Factor Authentication",
      subtitle: "Add an extra layer of security",
      type: "toggle",
      key: "twoFactor",
    },
    {
      title: "Active Sessions",
      subtitle: "Manage devices logged into your account",
      type: "action",
    },
  ],

  "Billing & Subscriptions": [
    {
      title: "Current Plan",
      subtitle: "View your subscription plan",
      type: "action",
    },
    {
      title: "Payment Methods",
      subtitle: "Manage payment methods",
      type: "action",
    },
    {
      title: "Payment History",
      subtitle: "View previous transactions",
      type: "action",
    },
  ],

  Accessibility: [
    {
      title: "Large Text",
      subtitle: "Increase text size",
      type: "toggle",
      key: "largeText",
    },
    {
      title: "High Contrast",
      subtitle: "Improve text contrast",
      type: "toggle",
      key: "highContrast",
    },
  ],

  "Privacy & Data": [
    {
      title: "Privacy Policy",
      subtitle: "Read our privacy policy",
      type: "action",
    },
    {
      title: "Data Usage",
      subtitle: "Learn how your data is used",
      type: "action",
    },
    {
      title: "Delete Account",
      subtitle: "Request account deletion",
      type: "action",
    },
  ],

  "Device Permissions": [
    {
      title: "Camera",
      subtitle: "Camera permission status",
      type: "action",
    },
    {
      title: "Location",
      subtitle: "Location permission status",
      type: "action",
    },
    {
      title: "Contacts",
      subtitle: "Contacts permission status",
      type: "action",
    },
  ],

  "Help & Support": [
    {
      title: "Frequently Asked Questions",
      subtitle: "Find answers to common questions",
      type: "action",
    },
    {
      title: "Contact Support",
      subtitle: "Get help from our support team",
      type: "action",
    },
    {
      title: "Report a Problem",
      subtitle: "Tell us about an issue",
      type: "action",
    },
  ],

  "App Information": [
    {
      title: "Application",
      subtitle: "Technician App",
      type: "info",
    },
    {
      title: "Version",
      subtitle: "App version information",
      type: "info",
    },
    {
      title: "Operating System",
      subtitle: "Device operating system",
      type: "info",
    },
    {
      title: "Device Model",
      subtitle: "Device model information",
      type: "info",
    },
  ],
};

export default function SettingsScreen({
  onBack,
  onLogout,
  username,
  deviceInfo,
  themeMode,
  language,
  onThemeChange,
  onLanguageChange,
}: Props) {
  const [selectedSetting, setSelectedSetting] =
    useState<string | null>(null);

  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [sound, setSound] = useState(true);
  const [vibration, setVibration] = useState(true);

  const [extraToggles, setExtraToggles] = useState<
    Record<string, boolean>
  >({
    twoFactor: false,
    largeText: false,
    highContrast: false,
  });

  // SYSTEM THEME
  const systemTheme = useColorScheme();

  const isDark =
    themeMode === "dark" ||
    (themeMode === "system" && systemTheme === "dark");

  // ALL SCREEN COLORS
  const colors = {
    background: isDark ? "#101923" : "#F1F6FF",
    card: isDark ? "#1B2938" : "#FFFFFF",
    text: isDark ? "#F1F5F9" : "#193D79",
    secondaryText: isDark ? "#B0C0D0" : "#899BB0",
    border: isDark ? "#3C5268" : "#E7EEF5",
    itemBorder: isDark ? "#34495E" : "#F0F3F7",
    iconBackground: isDark ? "#263D52" : "#EDF6FD",
  };

  const showMessage = (title: string) => {
    Alert.alert(
      title,
      `${title} is not connected yet.`
    );
  };

  // ==========================================
  // SETTING ROW
  // ==========================================

  const SettingRow = ({
    icon,
    title,
    subtitle,
    onPress,
  }: {
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    onPress: () => void;
  }) => (
    <TouchableOpacity
      style={[
        styles.item,
        { borderBottomColor: colors.itemBorder },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View
        style={[
          styles.itemIcon,
          { backgroundColor: colors.iconBackground },
        ]}
      >
        {icon}
      </View>

      <View style={styles.itemContent}>
        <Text
          style={[
            styles.itemTitle,
            { color: colors.text },
          ]}
        >
          {title}
        </Text>

        <Text
          style={[
            styles.itemSubtitle,
            { color: colors.secondaryText },
          ]}
        >
          {subtitle}
        </Text>
      </View>

      <ChevronRight size={19} color="#9AAEC1" />
    </TouchableOpacity>
  );

  // ==========================================
  // TOGGLE ROW
  // ==========================================

  const ToggleRow = ({
    icon,
    title,
    subtitle,
    value,
    onValueChange,
  }: {
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    value: boolean;
    onValueChange: (value: boolean) => void;
  }) => (
    <View
      style={[
        styles.item,
        { borderBottomColor: colors.itemBorder },
      ]}
    >
      <View
        style={[
          styles.itemIcon,
          { backgroundColor: colors.iconBackground },
        ]}
      >
        {icon}
      </View>

      <View style={styles.itemContent}>
        <Text
          style={[
            styles.itemTitle,
            { color: colors.text },
          ]}
        >
          {title}
        </Text>

        <Text
          style={[
            styles.itemSubtitle,
            { color: colors.secondaryText },
          ]}
        >
          {subtitle}
        </Text>
      </View>

      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{
          false: "#65758A",
          true: "#9BC9E9",
        }}
        thumbColor={value ? BLUE : "#F4F4F4"}
      />
    </View>
  );

  // ==========================================
  // SECTION
  // ==========================================

  const Section = ({
    title,
    children,
  }: {
    title: string;
    children: React.ReactNode;
  }) => (
    <View style={styles.section}>
      <Text
        style={[
          styles.sectionTitle,
          { color: colors.secondaryText },
        ]}
      >
        {title}
      </Text>

      <View
        style={[
          styles.sectionCard,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
          },
        ]}
      >
        {children}
      </View>
    </View>
  );

  // ==========================================
  // DETAIL VALUE
  // ==========================================

  const getDetailValue = (item: DetailItem) => {
    if (item.key === "username") {
      return username || "Not available";
    }

    if (item.title === "Version") {
      return deviceInfo?.appVersion ?? "1.0.0";
    }

    if (item.title === "Operating System") {
      return deviceInfo?.os ?? "Unknown";
    }

    if (item.title === "Device Model") {
      return deviceInfo?.model ?? "Unknown";
    }

    return item.subtitle;
  };

  // ==========================================
  // DETAIL SCREEN
  // ==========================================

  const renderDetailScreen = () => {
    if (!selectedSetting) return null;

    const items = settingsDetails[selectedSetting] ?? [];

    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background },
        ]}
      >
        <StatusBar
          backgroundColor={BLUE}
          barStyle="light-content"
        />

        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setSelectedSetting(null)}
          >
            <ArrowLeft size={22} color="#FFFFFF" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            {selectedSetting}
          </Text>

          <Text style={styles.headerSubtitle}>
            Manage your {selectedSetting.toLowerCase()} settings
          </Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          {/* NORMAL DETAIL ITEMS */}

          {selectedSetting !== "Appearance" &&
            selectedSetting !== "Language & Region" && (
              <View
                style={[
                  styles.detailCard,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                  },
                ]}
              >
                {items.map((item, index) => (
                  <View
                    key={item.title}
                    style={[
                      styles.detailItem,
                      {
                        borderBottomColor: colors.itemBorder,
                        borderBottomWidth:
                          index === items.length - 1 ? 0 : 1,
                      },
                    ]}
                  >
                    <View style={styles.detailItemContent}>
                      <Text
                        style={[
                          styles.itemTitle,
                          { color: colors.text },
                        ]}
                      >
                        {item.title}
                      </Text>

                      <Text
                        style={[
                          styles.itemSubtitle,
                          { color: colors.secondaryText },
                        ]}
                      >
                        {getDetailValue(item)}
                      </Text>
                    </View>

                    {item.type === "toggle" ? (
                      <Switch
                        value={
                          !!extraToggles[item.key ?? ""]
                        }
                        onValueChange={(value) =>
                          setExtraToggles((previous) => ({
                            ...previous,
                            [item.key ?? ""]: value,
                          }))
                        }
                        trackColor={{
                          false: "#65758A",
                          true: "#9BC9E9",
                        }}
                        thumbColor={
                          extraToggles[item.key ?? ""]
                            ? BLUE
                            : "#F4F4F4"
                        }
                      />
                    ) : item.type === "action" ? (
                      <TouchableOpacity
                        style={styles.detailAction}
                        onPress={() => showMessage(item.title)}
                      >
                        <ChevronRight
                          size={19}
                          color="#9AAEC1"
                        />
                      </TouchableOpacity>
                    ) : (
                      <Info
                        size={17}
                        color={colors.secondaryText}
                      />
                    )}
                  </View>
                ))}
              </View>
            )}

          {/* APPEARANCE OPTIONS */}

          {selectedSetting === "Appearance" && (
            <View
              style={[
                styles.detailCard,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                },
              ]}
            >
              {(
                [
                  {
                    value: "light",
                    label: "Light Theme",
                    subtitle: "Use light appearance",
                  },
                  {
                    value: "dark",
                    label: "Dark Theme",
                    subtitle: "Use dark appearance",
                  },
                  {
                    value: "system",
                    label: "System Default",
                    subtitle: "Follow device appearance",
                  },
                ] as const
              ).map((item) => (
                <TouchableOpacity
                  key={item.value}
                  style={[
                    styles.detailItem,
                    { borderBottomColor: colors.itemBorder },
                  ]}
                  onPress={() => onThemeChange(item.value)}
                >
                  <View style={styles.detailItemContent}>
                    <Text
                      style={[
                        styles.itemTitle,
                        { color: colors.text },
                      ]}
                    >
                      {item.label}
                    </Text>

                    <Text
                      style={[
                        styles.itemSubtitle,
                        { color: colors.secondaryText },
                      ]}
                    >
                      {item.subtitle}
                    </Text>
                  </View>

                  <View style={styles.radioOuter}>
                    {themeMode === item.value && (
                      <View style={styles.radioInner} />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* LANGUAGE OPTIONS */}

          {selectedSetting === "Language & Region" && (
            <View
              style={[
                styles.detailCard,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                },
              ]}
            >
              {(
                [
                  { value: "en", label: "English" },
                  { value: "gu", label: "ગુજરાતી" },
                  { value: "hi", label: "हिन्दी" },
                ] as const
              ).map((item) => (
                <TouchableOpacity
                  key={item.value}
                  style={[
                    styles.detailItem,
                    { borderBottomColor: colors.itemBorder },
                  ]}
                  onPress={() => onLanguageChange(item.value)}
                >
                  <View style={styles.detailItemContent}>
                    <Text
                      style={[
                        styles.itemTitle,
                        { color: colors.text },
                      ]}
                    >
                      {item.label}
                    </Text>
                  </View>

                  <View style={styles.radioOuter}>
                    {language === item.value && (
                      <View style={styles.radioInner} />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* EXTRA INFORMATION */}

          {selectedSetting === "Personal Details" && (
            <Text
              style={[
                styles.helperText,
                { color: colors.secondaryText },
              ]}
            >
              Your profile information is displayed here. Email and
              phone details can be added when they are available from
              your account API.
            </Text>
          )}

          {selectedSetting === "Device Permissions" && (
            <Text
              style={[
                styles.helperText,
                { color: colors.secondaryText },
              ]}
            >
              Permission controls will open your device settings once
              the permission integration is added.
            </Text>
          )}

          {selectedSetting === "Billing & Subscriptions" && (
            <Text
              style={[
                styles.helperText,
                { color: colors.secondaryText },
              ]}
            >
              Billing information will be available when connected to
              your account and payment services.
            </Text>
          )}
        </ScrollView>
      </View>
    );
  };

  if (selectedSetting) {
    return renderDetailScreen();
  }

  // ==========================================
  // MAIN SETTINGS SCREEN
  // ==========================================

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <StatusBar
        backgroundColor={BLUE}
        barStyle="light-content"
      />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
        >
          <ArrowLeft size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Settings</Text>

        <Text style={styles.headerSubtitle}>
          Manage your account and app preferences
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* ACCOUNT & PROFILE */}

        <Section title="ACCOUNT & PROFILE">
          <SettingRow
            icon={<User size={20} color={BLUE} />}
            title="Personal Details"
            subtitle={username || "View and manage your profile"}
            onPress={() => setSelectedSetting("Personal Details")}
          />

          <SettingRow
            icon={<Shield size={20} color={BLUE} />}
            title="Security & Login"
            subtitle="Password, 2FA and active sessions"
            onPress={() => setSelectedSetting("Security & Login")}
          />

          <SettingRow
            icon={<CreditCard size={20} color={BLUE} />}
            title="Billing & Subscriptions"
            subtitle="Plans and payment history"
            onPress={() =>
              setSelectedSetting("Billing & Subscriptions")
            }
          />
        </Section>

        {/* APP PREFERENCES */}

        <Section title="APP PREFERENCES">
          <SettingRow
            icon={<Palette size={20} color={BLUE} />}
            title="Appearance"
            subtitle="Light, dark or system theme"
            onPress={() => setSelectedSetting("Appearance")}
          />

          <SettingRow
            icon={<Globe size={20} color={BLUE} />}
            title="Language & Region"
            subtitle="Choose language and region"
            onPress={() =>
              setSelectedSetting("Language & Region")
            }
          />

          <SettingRow
            icon={<Accessibility size={20} color={BLUE} />}
            title="Accessibility"
            subtitle="Text size and display options"
            onPress={() => setSelectedSetting("Accessibility")}
          />
        </Section>

        {/* NOTIFICATIONS */}

        <Section title="NOTIFICATIONS & SOUNDS">
          <ToggleRow
            icon={<Bell size={20} color={BLUE} />}
            title="Push Notifications"
            subtitle="Receive app notifications"
            value={pushNotifications}
            onValueChange={setPushNotifications}
          />

          <ToggleRow
            icon={<Mail size={20} color={BLUE} />}
            title="Email Notifications"
            subtitle="Receive updates by email"
            value={emailNotifications}
            onValueChange={setEmailNotifications}
          />

          <ToggleRow
            icon={<Volume2 size={20} color={BLUE} />}
            title="Sound Effects"
            subtitle="Play in-app sounds"
            value={sound}
            onValueChange={setSound}
          />

          <ToggleRow
            icon={<Volume2 size={20} color={BLUE} />}
            title="Vibration"
            subtitle="Enable vibration feedback"
            value={vibration}
            onValueChange={setVibration}
          />
        </Section>

        {/* PRIVACY & PERMISSIONS */}

        <Section title="PRIVACY & PERMISSIONS">
          <SettingRow
            icon={<Lock size={20} color={BLUE} />}
            title="Privacy & Data"
            subtitle="Manage your data and privacy"
            onPress={() => setSelectedSetting("Privacy & Data")}
          />

          <SettingRow
            icon={<Shield size={20} color={BLUE} />}
            title="Device Permissions"
            subtitle="Camera, location and contacts"
            onPress={() =>
              setSelectedSetting("Device Permissions")
            }
          />
        </Section>

        {/* HELP & ABOUT */}

        <Section title="HELP & ABOUT">
          <SettingRow
            icon={<HelpCircle size={20} color={BLUE} />}
            title="Help & Support"
            subtitle="FAQs and customer support"
            onPress={() => setSelectedSetting("Help & Support")}
          />

          <SettingRow
            icon={<Info size={20} color={BLUE} />}
            title="App Information"
            subtitle={`Version ${deviceInfo?.appVersion ?? "1.0.0"}`}
            onPress={() => setSelectedSetting("App Information")}
          />
        </Section>

        {/* DEVICE INFORMATION */}

        <View
          style={[
            styles.deviceCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <Text style={styles.deviceTitle}>
            DEVICE INFORMATION
          </Text>

          <Text
            style={[
              styles.deviceText,
              { color: colors.secondaryText },
            ]}
          >
            Model: {deviceInfo?.model ?? "Loading..."}
          </Text>

          <Text
            style={[
              styles.deviceText,
              { color: colors.secondaryText },
            ]}
          >
            OS: {deviceInfo?.os ?? "Loading..."}
          </Text>

          <Text
            style={[
              styles.deviceText,
              { color: colors.secondaryText },
            ]}
          >
            Device ID: {deviceInfo?.deviceId ?? "Loading..."}
          </Text>
        </View>

        {/* LOGOUT */}

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={onLogout}
          activeOpacity={0.8}
        >
          <LogOut size={19} color="#E04444" />

          <Text style={styles.logoutText}>
            Log Out
          </Text>
        </TouchableOpacity>

        <Text
          style={[
            styles.footerText,
            { color: isDark ? "#8CC5EB" : BLUE },
          ]}
        >
          Technician App
        </Text>

        <Text
          style={[
            styles.footerVersion,
            { color: colors.secondaryText },
          ]}
        >
          Version {deviceInfo?.appVersion ?? "1.0.0"}
        </Text>
      </ScrollView>
    </View>
  );
}

// ============================================
// STYLES
// ============================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F6FF",
  },

  header: {
    backgroundColor: BLUE,
    paddingTop: 15,
    paddingBottom: 27,
    paddingHorizontal: 22,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },

  headerTitle: {
    fontSize: 25,
    fontWeight: "800",
    color: "#FFFFFF",
  },

  headerSubtitle: {
    fontSize: 12,
    color: "#DCEEFF",
    marginTop: 6,
  },

  content: {
    padding: 17,
    paddingBottom: 35,
  },

  section: {
    marginBottom: 19,
  },

  sectionTitle: {
    fontSize: 11,
    fontWeight: "800",
    color: "#7890A9",
    letterSpacing: 1,
    marginBottom: 9,
    marginLeft: 5,
  },

  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#E7EEF5",
  },

  item: {
    minHeight: 69,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F3F7",
  },

  itemIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#EDF6FD",
    alignItems: "center",
    justifyContent: "center",
  },

  itemContent: {
    flex: 1,
    marginLeft: 12,
    marginRight: 5,
  },

  itemTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#193D79",
  },

  itemSubtitle: {
    fontSize: 10,
    color: "#899BB0",
    marginTop: 4,
  },

  detailCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: "#E7EEF5",
  },

  detailItem: {
    minHeight: 70,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F3F7",
    paddingVertical: 12,
  },

  detailItemContent: {
    flex: 1,
    marginRight: 10,
  },

  detailAction: {
    width: 35,
    height: 35,
    alignItems: "center",
    justifyContent: "center",
  },

  helperText: {
    color: "#8295AA",
    fontSize: 11,
    lineHeight: 18,
    marginTop: 15,
    paddingHorizontal: 5,
  },

  deviceCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 15,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#E7EEF5",
  },

  deviceTitle: {
    fontSize: 11,
    fontWeight: "800",
    color: BLUE,
    letterSpacing: 0.8,
    marginBottom: 10,
  },

  deviceText: {
    fontSize: 11,
    color: "#60758D",
    marginTop: 5,
  },

  logoutButton: {
    height: 50,
    backgroundColor: "#FFF1F1",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#FFDADA",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  logoutText: {
    color: "#E04444",
    fontSize: 14,
    fontWeight: "800",
  },

  footerText: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 12,
    fontWeight: "700",
    color: BLUE,
  },

  footerVersion: {
    textAlign: "center",
    marginTop: 4,
    fontSize: 10,
    color: "#91A2B5",
  },

  radioOuter: {
    width: 21,
    height: 21,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: BLUE,
    alignItems: "center",
    justifyContent: "center",
  },

  radioInner: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: BLUE,
  },
});