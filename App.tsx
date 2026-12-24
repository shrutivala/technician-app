import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { loginUser } from "./services/login.api";
import DashboardScreen from "./components/DashboardScreen";
import JobExecutionScreen from "./components/JobExecutionScreen";
import UpdateScreen from "./components/UpdateScreen";
import JobCompletionScreen from "./components/JobCompletionScreen";
import HomeScreen from "./HomeScreen";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Alert,
  ActivityIndicator,
  useWindowDimensions,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";

import {
  SafeAreaProvider,
  SafeAreaView,
} from "react-native-safe-area-context";

import Svg, { Path } from "react-native-svg";

import {
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
  Fingerprint,
  Settings,
  Smartphone,
  Monitor,
  Laptop,
  ArrowLeft,
} from "lucide-react-native";

import {
  getDeviceInfo,
  registerUser,
  type DeviceInfo,
} from "./services/auth.api";

import SettingsScreen from "./components/settingsScreens";

// ============================================
// PASSWORD FIELD
// ============================================

type PasswordFieldProps = {
  password: string;
  setPassword: (value: string) => void;
  showPassword: boolean;
  setShowPassword: (value: boolean) => void;
};

function PasswordField({
  password,
  setPassword,
  showPassword,
  setShowPassword,
}: PasswordFieldProps) {
  return (
    <>
      <Text style={styles.label}>Password</Text>

      <View style={styles.inputContainer}>
        <LockKeyhole size={17} color="#5278A8" />

        <TextInput
          style={styles.input}
          placeholder="Enter Your Password"
          placeholderTextColor="#8A9BB2"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          autoCorrect={false}
          spellCheck={false}
          editable={true}
          selectionColor="#287DBB"
        />

        <TouchableOpacity
          onPress={() => setShowPassword(!showPassword)}
          activeOpacity={0.7}
        >
          {showPassword ? (
            <EyeOff size={18} color="#5278A8" />
          ) : (
            <Eye size={18} color="#5278A8" />
          )}
        </TouchableOpacity>
      </View>
    </>
  );
}

// ============================================
// TECHNICIAN LOGO
// ============================================


const GrumbleLogo = () => {
  return (
      <View style={styles.technicianLogo}>
        <Image
            source={require("./assets/grumble-logo.png")}
            style={styles.grumbleLogoImage}
            resizeMode="contain"
        />
      </View>
  );
};

// const GrumbleLogo = () => {
//   return (
//     <View style={styles.technicianLogo}>
//
//       {/* ORIGINAL STYLE GRUMBLE SYMBOL */}
//       <Svg
//         width={90}
//         height={75}
//         viewBox="0 0 90 75"
//       >
//         {/* Top Grey Shape */}
//         <Path
//           d="M29 2 L49 14 L31 25 L12 36 L12 17 Z"
//           fill="#858585"
//         />
//
//         {/* Left Blue Shape */}
//         <Path
//           d="M12 17 L23 24 L23 49 L40 59 L40 74 L12 57 Z"
//           fill="#303D91"
//         />
//
//         {/* Center Grey Shape */}
//         <Path
//           d="M40 34 L60 22 L72 29 L52 42 L52 57 L40 50 Z"
//           fill="#858585"
//         />
//
//         {/* Right Blue Shape */}
//         <Path
//           d="M60 43 L72 36 L72 62 L60 70 Z"
//           fill="#303D91"
//         />
//       </Svg>
//
//       {/* GRUMBLE TEXT */}
//       <Text style={styles.grumbleLogoTitle}>
//         GRUMBLE
//       </Text>
//
//       {/* TAGLINE */}
//       <Text style={styles.grumbleLogoSubtitle}>
//         SWIFT SOLUTION
//       </Text>
//
//     </View>
//   );
// };


// ============================================
// DEVICE FIELD
// ============================================

function DeviceField({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.inputContainer}>
        {icon}

        <TextInput
          style={styles.input}
          value={value}
          editable={false}
          selectTextOnFocus={false}
        />
      </View>
    </>
  );
}

// ============================================
// MAIN APP
// ============================================

export default function App() {
  return (
    <SafeAreaProvider>
      <TechnicianApp />
    </SafeAreaProvider>
  );
}

// ============================================
// TECHNICIAN APP
// ============================================
type ThemeMode = "light" | "dark" | "system";
type AppLanguage = "en" | "gu" | "hi";

const translations = {
  en: {
    login: "Technician Login",
    register: "Technician Register",
    welcome: "Welcome Back!",
    create: "Create Account!",
    loginDescription: "Log in to continue",
    registerDescription: "Register to continue",
    username: "Username",
    technicianId: "Technician ID / Mobile Number",
    secureCode: "Secure Code",
    password: "Password",
    enterUsername: "Enter your username",
    enterPassword: "Enter Your Password",
    enterCode: "Enter your secure code",
    loginButton: "Log In",
    registerButton: "Register",
    settings: "Settings",
  },
  gu: {
    login: "ટેકનિશિયન લોગિન",
    register: "ટેકનિશિયન રજિસ્ટર",
    welcome: "ફરી સ્વાગત છે!",
    create: "એકાઉન્ટ બનાવો!",
    loginDescription: "ચાલુ રાખવા લોગિન કરો",
    registerDescription: "રજિસ્ટર કરવા માટે ચાલુ રાખો",
    username: "યુઝરનેમ",
    technicianId: "ટેકનિશિયન ID / મોબાઇલ નંબર",
    secureCode: "સિક્યોર કોડ",
    password: "પાસવર્ડ",
    enterUsername: "તમારું યુઝરનેમ દાખલ કરો",
    enterPassword: "તમારો પાસવર્ડ દાખલ કરો",
    enterCode: "સિક્યોર કોડ દાખલ કરો",
    loginButton: "લોગિન",
    registerButton: "રજિસ્ટર",
    settings: "સેટિંગ્સ",
  },
  hi: {
    login: "टेक्नीशियन लॉगिन",
    register: "टेक्नीशियन रजिस्टर",
    welcome: "वापसी पर स्वागत है!",
    create: "खाता बनाएं!",
    loginDescription: "जारी रखने के लिए लॉगिन करें",
    registerDescription: "रजिस्टर करने के लिए आगे बढ़ें",
    username: "यूज़रनेम",
    technicianId: "टेक्नीशियन ID / मोबाइल नंबर",
    secureCode: "सिक्योर कोड",
    password: "पासवर्ड",
    enterUsername: "अपना यूज़रनेम दर्ज करें",
    enterPassword: "अपना पासवर्ड दर्ज करें",
    enterCode: "अपना सिक्योर कोड दर्ज करें",
    loginButton: "लॉगिन",
    registerButton: "रजिस्टर",
    settings: "सेटिंग्स",
  },
};
function TechnicianApp() {
  const systemTheme = useColorScheme();
const [isLoggedIn, setIsLoggedIn] = useState(false);
const [themeMode, setThemeMode] = useState<ThemeMode>("light");
const [language, setLanguage] = useState<AppLanguage>("en");

const isDark =
  themeMode === "dark" ||
  (themeMode === "system" && systemTheme === "dark");

const t = translations[language];

const colors = {
  background: isDark ? "#101923" : "#F1F6FF",
  card: isDark ? "#1B2938" : "#FFFFFF",
  text: isDark ? "#F1F5F9" : "#12357D",
  secondaryText: isDark ? "#B0C0D0" : "#8A9CB5",
  inputBackground: isDark ? "#263748" : "#F8FAFD",
  inputBorder: isDark ? "#3C5268" : "#E0E8F1",
};

useEffect(() => {
  const loadPreferences = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem("appTheme");
      const savedLanguage = await AsyncStorage.getItem("appLanguage");

      if (
        savedTheme === "light" ||
        savedTheme === "dark" ||
        savedTheme === "system"
      ) {
        setThemeMode(savedTheme);
      }

      if (
        savedLanguage === "en" ||
        savedLanguage === "gu" ||
        savedLanguage === "hi"
      ) {
        setLanguage(savedLanguage);
      }
    } catch (error) {
      console.log("Preference loading error:", error);
    }
  };

  loadPreferences();
}, []);

const changeTheme = async (value: ThemeMode) => {
  setThemeMode(value);
  await AsyncStorage.setItem("appTheme", value);
};

const changeLanguage = async (value: AppLanguage) => {
  setLanguage(value);
  await AsyncStorage.setItem("appLanguage", value);
};
  const { width, height } = useWindowDimensions();

  const [isRegister, setIsRegister] = useState(false);
  const [isSettings, setIsSettings] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [secureCode, setSecureCode] = useState("");

  const [deviceInfo, setDeviceInfo] =
    useState<DeviceInfo | null>(null);

  const [loading, setLoading] = useState(false);

  // Track keyboard visibility
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  const fieldsScrollRef = useRef<ScrollView>(null);

  const cardWidth = Math.min(width - 24, 420);
  const logoSpace = Math.min(height * 0.06, 45);
const [selectedTask, setSelectedTask] = useState<any>(null);
const [completionData, setCompletionData] = useState<any>(null);
const [showJobCompletion, setShowJobCompletion] = useState(false);
  // ==========================================
  // KEYBOARD VISIBILITY
  // ==========================================

  useEffect(() => {
    const showSubscription = Keyboard.addListener(
      "keyboardDidShow",
      () => {
        setKeyboardVisible(true);
      }
    );

    const hideSubscription = Keyboard.addListener(
      "keyboardDidHide",
      () => {
        setKeyboardVisible(false);
      }
    );

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  // ==========================================
  // DEVICE INFORMATION
  // ==========================================

  useEffect(() => {
    const loadDeviceInfo = async () => {
      try {
        const info = await getDeviceInfo();
        setDeviceInfo(info);
      } catch (error) {
        console.log("Device information error:", error);

        Alert.alert(
          "Device Error",
          "Unable to load device information."
        );
      }
    };

    loadDeviceInfo();
  }, []);

  // ==========================================
  // RESET FORM
  // ==========================================

  const resetForm = () => {
    setUsername("");
    setPassword("");
    setSecureCode("");
    setShowPassword(false);

    fieldsScrollRef.current?.scrollTo({
      y: 0,
      animated: false,
    });
  };

  // ==========================================
  // SWITCH LOGIN / REGISTER
  // ==========================================

  const toggleScreen = () => {
    if (loading) return;

    Keyboard.dismiss();
    resetForm();

    setIsRegister((previous) => !previous);
  };

  // ==========================================
  // REGISTER API
  // ==========================================

  const handleRegister = async () => {
    Keyboard.dismiss();

    if (
      !username.trim() ||
      !password ||
      !secureCode.trim()
    ) {
      Alert.alert("Validation", "Please fill all fields");
      return;
    }

    const code = Number(secureCode);

    if (!Number.isSafeInteger(code)) {
      Alert.alert(
        "Validation",
        "Secure Code must be a valid integer"
      );
      return;
    }

    if (!deviceInfo) {
      Alert.alert(
        "Please wait",
        "Device information is still loading."
      );
      return;
    }

    const registrationData = {
      username: username.trim(),
      secureCode: code,
      deviceId: deviceInfo.deviceId,
      password,
      model: deviceInfo.model,
      os: deviceInfo.os,
      appVersion: deviceInfo.appVersion,
    };

    console.log("Registration Request:", registrationData);

    try {
      setLoading(true);

      const result = await registerUser(registrationData);

      console.log("Registration Response:", result);

      Alert.alert(
        "Success",
        "Registration completed successfully!"
      );

      resetForm();
      setIsRegister(false);
    } catch (error) {
      console.log("Registration Error:", error);

      Alert.alert(
        "Registration Failed",
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // LOGIN
  // ==========================================

  



const handleLogin = async () => {
  Keyboard.dismiss();

  if (!username.trim() || !password.trim()) {
    Alert.alert(
      "Validation",
      "Please enter username and password"
    );
    return;
  }

  if (!deviceInfo?.deviceId) {
    Alert.alert(
      "Device Error",
      "Device ID is not available. Please wait and try again."
    );
    return;
  }

  try {
    setLoading(true);

    const result = await loginUser({
      username: username.trim(),
      password: password,
      deviceId: deviceInfo.deviceId,
    });

    console.log("LOGIN SUCCESS:", result);

    setIsLoggedIn(true);

  } catch (error: any) {
    console.log("LOGIN ERROR:", error);

    Alert.alert(
      "Login Failed",
      error.message || "Something went wrong"
    );
  } finally {
    setLoading(false);
  }
};




  // ==========================================
  // SETTINGS
  // ==========================================

  const handleSettings = () => {
    if (loading) return;

    Keyboard.dismiss();
    setIsSettings(true);
  };

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {
    Alert.alert(
      "Confirm Logout",
      "Are you sure you want to log out?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Log Out",
          style: "destructive",
          onPress: () => {
            resetForm();
            setIsRegister(false);
            setIsSettings(false);
          },
        },
      ]
    );
  };

  // ==========================================
  // SETTINGS SCREEN
  // ==========================================

  if (isSettings) {
    return (
      <SafeAreaView
        style={styles.safeArea}
        edges={["top", "bottom"]}
      >
        <StatusBar
          backgroundColor="#F1F6FF"
          barStyle="dark-content"
        />

       <SettingsScreen
  onBack={() => setIsSettings(false)}
  onLogout={handleLogout}
  username={username}
  deviceInfo={deviceInfo}
  themeMode={themeMode}
  language={language}
  onThemeChange={changeTheme}
  onLanguageChange={changeLanguage}
/>
      </SafeAreaView>
    );
  }
// DASHBOARD SCREEN

// DASHBOARD AND JOB EXECUTION AND COMPLETION

if (isLoggedIn) {
  // 1. Show Job Completion when status is Resolved
  if (selectedTask && showJobCompletion) {
    return (
      <JobCompletionScreen
        task={selectedTask}
        completionData={completionData}
        onBack={() => {
          setShowJobCompletion(false);
          setCompletionData(null);
          setSelectedTask(null);
        }}
        onComplete={(data) => {
          console.log("JOB COMPLETED:", {
            task: selectedTask,
            completionData,
            ...data,
          });

          Alert.alert(
            "Success",
            "Job completed successfully!",
            [
              {
                text: "OK",
                onPress: () => {
                  setShowJobCompletion(false);
                  setCompletionData(null);
                  setSelectedTask(null);
                },
              },
            ]
          );
        }}
      />
    );
  }

  // 2. Show Job Execution when a task is selected
  if (selectedTask) {
    return (
      <JobExecutionScreen
        onBack={() => {
          setSelectedTask(null);
          setCompletionData(null);
        }}
        onUpdate={(data) => {
          console.log("Job Update:", {
            task: selectedTask,
            ...data,
          });

          setCompletionData(data);

          if (data.status === "Resolved") {
            setShowJobCompletion(true);
          } else {
            Alert.alert(
              "Job Updated",
              `Job status updated to ${data.status}`
            );

            setSelectedTask(null);
            setCompletionData(null);
          }
        }}
      />
    );
  }

  // 3. Otherwise show Dashboard
  return (
    <DashboardScreen
      onBack={() => {
        setIsLoggedIn(false);
      }}
      onLogout={() => {
        setIsLoggedIn(false);
        setSelectedTask(null);
        setCompletionData(null);
        setShowJobCompletion(false);
        resetForm();
      }}
      onTaskPress={(task) => {
        setSelectedTask(task);
        setCompletionData(null);
        setShowJobCompletion(false);
      }}
    />
  );
}
  // ==========================================
  // LOGIN / REGISTER SCREEN
  // ==========================================

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={["top", "bottom"]}
    >
      <StatusBar
        backgroundColor="#F1F6FF"
        barStyle="dark-content"
      />

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={0}
      >
        <View style={styles.screen}>
          <View
            style={[
              styles.card,
              { width: cardWidth },
            ]}
          >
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

            {/* SETTINGS ICON */}

            {!isRegister && (
              <TouchableOpacity
                style={styles.settingsButton}
                onPress={handleSettings}
                activeOpacity={0.7}
              >
                <Settings size={20} color="#FFFFFF" />
              </TouchableOpacity>
            )}

            {/* HEADER */}

            <View
              style={[
                styles.header,
                !isRegister && styles.loginHeader,
                !isRegister &&
                  keyboardVisible && {
                    paddingTop: 8,
                  },
              ]}
            >
            
              {isRegister && (
                <TouchableOpacity
                  style={styles.backButton}
                  onPress={toggleScreen}
                  disabled={loading}
                >
                  <ArrowLeft
                    size={21}
                    color="#123B8A"
                  />
                </TouchableOpacity>
              )}

              {/* Hide logo only on Login while keyboard is open */}

              {!isRegister && !keyboardVisible && (
                <>
                <GrumbleLogo />
                  <View style={{ height: logoSpace }} />
                </>
              )}

              <Text style={styles.heading}>
  {isRegister ? t.register : t.login}
</Text>

<Text style={styles.subtitle}>
  {isRegister ? t.create : t.welcome}
</Text>

<Text style={styles.description}>
  {isRegister ? t.registerDescription : t.loginDescription}
</Text>
            </View>

            {/* INPUT FIELDS */}

            <ScrollView
              ref={fieldsScrollRef}
              style={styles.fieldsScroll}
              contentContainerStyle={styles.fieldsContent}
              scrollEnabled={true}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="always"
              keyboardDismissMode="none"
              nestedScrollEnabled
              automaticallyAdjustKeyboardInsets={
                Platform.OS === "ios"
              }
            >
              {/* USERNAME */}

              <Text style={styles.label}>
                {isRegister
                  ? "Username"
                  : "User Name"}
              </Text>

              <View style={styles.inputContainer}>
                <UserRound
                  size={17}
                  color="#5278A8"
                />

                <TextInput
                    style={styles.input}
                    placeholder="Enter your username"
                    placeholderTextColor="#8A9BB2"
                    value={username}
                    onChangeText={(text) => {
                      const filteredText = text.replace(/[^a-zA-Z_]/g, "");
                      setUsername(filteredText);
                    }}
                    autoCapitalize="none"
                    autoCorrect={false}
                    spellCheck={false}
                    editable={!loading}
                    selectionColor="#287DBB"
                    keyboardType="default"
                />
              </View>

              {/* REGISTER FIELDS */}

              {isRegister && (
                <>
                  {/* SECURE CODE */}

                  <Text style={styles.label}>
                    Secure Code
                  </Text>

                  <View style={styles.inputContainer}>
                    <LockKeyhole
                      size={17}
                      color="#5278A8"
                    />

                    <TextInput
                      style={styles.input}
                      placeholder="Enter your secure code"
                      placeholderTextColor="#8A9BB2"
                      value={secureCode}
                      onChangeText={setSecureCode}
                      keyboardType="number-pad"
                      editable={!loading}
                      selectionColor="#287DBB"
                    />
                  </View>

                  {/* PASSWORD */}

                  <PasswordField
                    password={password}
                    setPassword={setPassword}
                    showPassword={showPassword}
                    setShowPassword={setShowPassword}
                  />

                  {/* DEVICE ID */}

                  <DeviceField
                    label="Device ID"
                    value={deviceInfo?.deviceId ?? "Loading..."}
                    icon={
                      <Smartphone
                        size={17}
                        color="#5278A8"
                      />
                    }
                  />

                  {/* DEVICE MODEL */}

                  <DeviceField
                    label="Device Model"
                    value={deviceInfo?.model ?? "Loading..."}
                    icon={
                      <Monitor
                        size={17}
                        color="#5278A8"
                      />
                    }
                  />

                  {/* OPERATING SYSTEM */}

                  <DeviceField
                    label="Operating System"
                    value={deviceInfo?.os ?? "Loading..."}
                    icon={
                      <Laptop
                        size={17}
                        color="#5278A8"
                      />
                    }
                  />

                  {/* APP VERSION */}

                  <DeviceField
                    label="App Version"
                    value={deviceInfo?.appVersion ?? "Loading..."}
                    icon={
                      <Settings
                        size={17}
                        color="#5278A8"
                      />
                    }
                  />
                </>
              )}

              {/* LOGIN PASSWORD */}

              
{/* LOGIN DEVICE ID */}

{!isRegister && (
  <>
    <DeviceField
      label="Device ID"
      value={deviceInfo?.deviceId ?? "Loading..."}
      icon={
        <Smartphone
          size={17}
          color="#5278A8"
        />
      }
    />

    {/* LOGIN PASSWORD */}

    <PasswordField
      password={password}
      setPassword={setPassword}
      showPassword={showPassword}
      setShowPassword={setShowPassword}
    />
  </>
)}

            </ScrollView>

            {/* FOOTER */}

            <View style={styles.footer}>
              {!isRegister && (
                <View style={styles.fingerprint}>
                  <View style={styles.fingerprintCircle}>
                    <Fingerprint
                      size={36}
                      color="#287DBB"
                      strokeWidth={1.7}
                    />
                  </View>
                </View>
              )}

              <View style={styles.buttons}>
                <TouchableOpacity
                  style={styles.primaryButton}
                  disabled={loading}
                  activeOpacity={0.8}
                  onPress={() => {
                    if (isRegister) {
                      handleRegister();
                    } else {
                      handleLogin();
                    }
                  }}
                >
                  {loading ? (
                    <ActivityIndicator
                      size="small"
                      color="#FFFFFF"
                    />
                  ) : (
                    <Text style={styles.primaryButtonText}>
                      {isRegister ? "Register" : "Log In"}
                    </Text>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.secondaryButton}
                  disabled={loading}
                  activeOpacity={0.8}
                  onPress={toggleScreen}
                >
                  <Text style={styles.secondaryButtonText}>
                    {isRegister ? "Login" : "Register"}
                  </Text>
                </TouchableOpacity>
              </View>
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
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ============================================
// STYLES
// ============================================

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F1F6FF",
  },

  keyboardContainer: {
    flex: 1,
  },

  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  card: {
    flex: 1,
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

  // TOP WAVES

  topWave: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 125,
    zIndex: 0,
  },

  // SETTINGS

  settingsButton: {
    position: "absolute",
    top: 15,
    right: 15,
    width: 38,
    height: 38,
    borderRadius: 20,
    backgroundColor: "#A9B6C3",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 6,
    elevation: 3,
  },

  // HEADER

  header: {
    paddingHorizontal: 20,
    paddingTop: 92,
    flexShrink: 0,
    zIndex: 1,
    paddingBottom: 0,
  },

  loginHeader: {
    paddingTop: 25,
    alignItems: "center",
  },

  backButton: {
    position: "absolute",
    top: 43,
    left: 17,
    width: 38,
    height: 38,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 5,
    backgroundColor: "#EEF6FD",
  },

  // LOGO



  technicianLogo: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginTop: 55,
    marginBottom: 15,
  },

  grumbleLogoImage: {
    width: 260,
    height: 145,
  },


  // HEADING

  heading: {
    fontSize: 21,
    fontWeight: "700",
    color: "#12357D",
    letterSpacing: 0.2,
    textAlign: "center",
    marginTop:5,
  },

  subtitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#5879A8",
    marginTop: 12,
    textAlign: "center",
  },

  description: {
    fontSize: 12,
    fontWeight: "400",
    color: "#8A9CB5",
    marginTop: 9,
    marginBottom: 20,
    textAlign: "center",
  },

  // INPUT FIELDS

  fieldsScroll: {
    flex: 1,
    minHeight: 0,
    zIndex: 2,
    elevation: 2,
  },

  fieldsContent: {
    paddingHorizontal: 20,
    paddingTop: 0,
    paddingBottom: 25,
  },

  label: {
    fontSize: 11,
    fontWeight: "700",
    color: "#193D79",
    marginBottom: 7,
    marginTop: 2,
  },

  inputContainer: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: "#E0E8F1",
    borderRadius: 24,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    marginBottom: 17,
    backgroundColor: "#F8FAFD",
  },

  input: {
    flex: 1,
    minWidth: 0,
    fontSize: 14,
    color: "#183C83",
    paddingVertical: 9,
    paddingHorizontal: 9,
    textAlignVertical: "center",
    includeFontPadding: true,
  },

  // FOOTER

  footer: {
    flexShrink: 0,
    paddingHorizontal: 20,
    paddingTop: 7,
    paddingBottom: 43,
    backgroundColor: "transparent",
    zIndex: 2,
  },

  fingerprint: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },

  fingerprintCircle: {
    width: 52,
    height: 52,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EFF8FE",
    borderWidth: 1,
    borderColor: "#D7EBF8",
  },

  // BUTTONS

  buttons: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 14,
    marginTop: 25,
  },

  primaryButton: {
    minWidth: 115,
    height: 42,
    paddingHorizontal: 22,
    borderRadius: 24,
    backgroundColor: "#287DBB",
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.4,
  },

  secondaryButton: {
    minWidth: 115,
    height: 42,
    paddingHorizontal: 22,
    borderRadius: 24,
    borderWidth: 1.3,
    borderColor: "#A9D2ED",
    backgroundColor: "#F4FAFE",
    alignItems: "center",
    justifyContent: "center",
  },

  secondaryButtonText: {
    color: "#24649D",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.4,
  },

  // BOTTOM WAVES

  bottomWave: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    zIndex: 0,
  },
});
