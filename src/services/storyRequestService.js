import api from "./api";

async function request(method, path, accessToken, body, options = {}) {
  const { data } = await api.request({
    method,
    url: path,
    data: body,
    signal: options.signal,
    timeout: 30000,
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (data?.success !== true) {
    throw new Error(data?.message || "Story request failed");
  }

  return data.data;
}

export function previewStoryRequest(accessToken, payload) {
  return request("POST", "/requests/preview", accessToken, payload);
}

export function createStoryRequest(accessToken, payload) {
  return request("POST", "/requests", accessToken, payload);
}

export function submitStoryRequest(accessToken, id) {
  return request("POST", `/requests/${id}/submit`, accessToken);
}

export function getStoryRequest(accessToken, id, options) {
  return request("GET", `/requests/${id}`, accessToken, undefined, options);
}
