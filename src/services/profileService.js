import api from "./api";

async function getProfileData(path, accessToken, { signal } = {}) {
  const { data } = await api.get(path, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    timeout: 30000,
    signal,
  });

  if (data?.success !== true) {
    throw new Error("Invalid profile response");
  }

  return data.data;
}

export async function getChildren(accessToken, options) {
  const children = await getProfileData("/children", accessToken, options);

  if (!Array.isArray(children)) {
    throw new Error("Invalid children response");
  }

  return children;
}

export function getCreditBalance(accessToken, options) {
  return getProfileData("/credits/balance", accessToken, options);
}

export function getLibrarySummary(accessToken, options) {
  return getProfileData("/library/summary", accessToken, options);
}

export async function createChild(accessToken, childData) {
  const { data } = await api.post("/children", childData, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    timeout: 30000,
  });

  if (data?.success !== true) {
    throw new Error("Invalid create child response");
  }

  return data.data;
}

// Update an existing child profile
export async function updateChild(accessToken, childId, childData) {
  const { data } = await api.patch(`/children/${childId}`, childData, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    timeout: 30000,
  });

  if (data?.success !== true) {
    throw new Error("Invalid update child response");
  }

  return data.data;
}

// Upload the account avatar
export async function uploadAvatar(accessToken, file) {
  const formData = new FormData();

  formData.append("file", file);

  await api.post("/users/me/avatar", formData, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    timeout: 30000,
  });
}

// Fetch the private avatar as binary data
export async function getAvatar(accessToken, { signal } = {}) {
  try {
    const { data } = await api.get("/users/me/avatar", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      responseType: "blob",
      timeout: 30000,
      params: { v: Date.now() },
      signal,
    });

    return data;
  } catch (error) {
    if (error.response?.status === 404) {
      return null;
    }

    throw error;
  }
}

// Export the authenticated user's data
export async function exportAccountData(accessToken) {
  return getProfileData("/users/me/export", accessToken);
}

// Fetch the public privacy policy
export async function getPrivacyPolicy() {
  const { data } = await api.get("/privacy", {
    timeout: 30000,
  });

  if (data?.success !== true || !data.data) {
    throw new Error("Invalid privacy policy response");
  }

  return data.data;
}

// Delete the account after password verification
export async function deleteAccount(accessToken, password) {
  const { data } = await api.delete("/users/me", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    data: { password },
    timeout: 30000,
  });

  if (data?.success !== true) {
    throw new Error("Invalid delete account response");
  }

  return data.data;
}
