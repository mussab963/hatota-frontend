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

// Load all library pages for the existing client-side filters
export async function getAllLibrary(accessToken, { signal } = {}) {
  const first = await getLibrary(
    accessToken,
    { page: 1, limit: 10 },
    { signal },
  );

  if (!Array.isArray(first.data)) {
    throw new Error("Invalid library items");
  }

  const stories = [...first.data];

  for (let page = 2; page <= first.meta.totalPages; page++) {
    const result = await getLibrary(
      accessToken,
      { page, limit: 10 },
      { signal },
    );

    stories.push(...result.data);
  }

  return stories;
}
