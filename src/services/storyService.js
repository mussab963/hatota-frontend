import api from "./api";

// Fetch the user's library with filters and pagination
export async function getLibrary(accessToken, params = {}, { signal } = {}) {
  const { data } = await api.get("/library", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    params: {
      page: 1,
      limit: 10,
      ...params,
    },
    timeout: 30000,
    signal,
  });

  if (data?.success !== true) {
    throw new Error("Invalid library response");
  }

  return data;
}
