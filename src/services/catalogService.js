import api from "./api";

// Shared request for public catalog data
async function getCatalogItems(path, { signal, params } = {}) {
  const { data } = await api.get(path, {
    signal,
    params,
    timeout: 30000,
  });

  if (data?.success !== true || !Array.isArray(data.data)) {
    throw new Error("Invalid catalog response");
  }

  return data.data;
}

// Plans and homepage samples
export function getPlans(options) {
  return getCatalogItems("/plans", options);
}

export function getSamples(options) {
  return getCatalogItems("/samples", options);
}

// Story creation options
export function getCategories(options) {
  return getCatalogItems("/categories", options);
}

export function getInterests(options) {
  return getCatalogItems("/interests", options);
}

export function getNarrators(options) {
  return getCatalogItems("/narrators", options);
}

export function getMusic(options) {
  return getCatalogItems("/music", options);
}

export function getArtStyles(options) {
  return getCatalogItems("/art-styles", options);
}

export function getTemplates(params = {}, options = {}) {
  return getCatalogItems("/templates", {
    ...options,
    params: {
      page: 1,
      limit: 50,
      ...params,
    },
  });
}
