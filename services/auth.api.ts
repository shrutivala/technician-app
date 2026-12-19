
import * as Crypto from "expo-crypto";
import * as Device from "expo-device";
import * as Application from "expo-application";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

const API_URL =
  "http://62.72.30.230:9502/auth-service/appusers/register";

export interface RegisterRequest {
  username: string;
  secureCode: number;
  deviceId: string;
  password: string;
  model: string;
  os: string;
  appVersion: string;
}

export interface DeviceInfo {
  deviceId: string;
  model: string;
  os: string;
  appVersion: string;
}

export async function getDeviceInfo(): Promise<DeviceInfo> {
  let deviceId = await AsyncStorage.getItem("deviceId");

  if (!deviceId) {
    deviceId = Crypto.randomUUID();
    await AsyncStorage.setItem("deviceId", deviceId);
  }

  return {
    deviceId,
    model: Device.modelName ?? "Unknown Device",
    os: Platform.OS,
    appVersion:
      Application.nativeApplicationVersion ?? "1.0.0",
  };
}

export async function registerUser(
  data: RegisterRequest
): Promise<unknown> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(data),
  });

  const responseText = await response.text();
  console.log("API STATUS:", response.status);
console.log("API RESPONSE:", responseText);
console.log("API SUCCESS:", response.ok);

  if (!response.ok) {
    throw new Error(
      `HTTP ${response.status}: ${
        responseText || "Registration failed"
      }`
    );
  }

  if (!responseText) {
    return { message: "Registration successful" };
  }

  try {
    return JSON.parse(responseText);
  } catch {
    return responseText;
  }
}
