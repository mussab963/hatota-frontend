import api from "./api";

const timeout = 30000;

function unwrapResponse(response) {
  const payload = response.data;

  if (payload?.success !== true) {
    throw new Error("Invalid authentication response");
  }

  return payload.data;
}

// Login
export async function login(credentials) {
  const response = await api.post("/auth/login", credentials, { timeout });

  return unwrapResponse(response);
}

// Register
export async function register(accountData) {
  const response = await api.post("/auth/register", accountData, { timeout });

  return unwrapResponse(response);
}

// Refresh session
export async function refreshSession(refreshToken) {
  const response = await api.post(
    "/auth/refresh",
    { refreshToken },
    { timeout },
  );

  return unwrapResponse(response);
}

// Current user
export async function getCurrentUser(accessToken, { signal } = {}) {
  const response = await api.get("/users/me", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    timeout,
    signal,
  });

  return unwrapResponse(response);
}

// Logout
export async function logout(accessToken) {
  const response = await api.post("/auth/logout", undefined, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    timeout,
  });

  return unwrapResponse(response);
}

export async function updateCurrentUser(accessToken, profileData) {
  const response = await api.patch("/users/me", profileData, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    timeout,
  });

  return unwrapResponse(response);
}
export async function forgotPassword(email) {
  const response = await api.post(
    "/auth/forgot-password",
    { email },
    { timeout },
  );

  return unwrapResponse(response);
}

export async function resetPassword(token, newPassword) {
  const response = await api.post(
    "/auth/reset-password",
    { token, newPassword },
    { timeout },
  );

  return unwrapResponse(response);
}