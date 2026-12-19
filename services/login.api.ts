
const LOGIN_API_URL =
  "http://62.72.30.230:9502/auth-service/appusers/authenticate";

export interface LoginRequest {
  username: string;
  password: string;
  deviceId: string;
}

export const loginUser = async (data: LoginRequest) => {
  const requestBody = {
    username: data.username.trim(),
    password: data.password,
    deviceId: data.deviceId,
  };

  console.log("LOGIN REQUEST:", {
    username: requestBody.username,
    password: "******",
    deviceId: requestBody.deviceId,
  });

  const response = await fetch(LOGIN_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(requestBody),
  });

  const responseText = await response.text();

  console.log("LOGIN STATUS:", response.status);
  console.log("LOGIN RESPONSE:", responseText);

  let responseData: any;

  try {
    responseData = responseText
      ? JSON.parse(responseText)
      : {};
  } catch {
    responseData = responseText;
  }

  if (!response.ok) {
    throw new Error(
      typeof responseData === "object"
        ? responseData.message || `Login failed: ${response.status}`
        : responseData || `Login failed: ${response.status}`
    );
  }

  return responseData;
};
