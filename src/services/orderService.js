import api from "./api";

// Shared authenticated request
async function orderRequest(method, url, accessToken, data, options = {}) {
  const response = await api.request({
    method,
    url,
    data,
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    timeout: 30000,
    signal: options.signal,
  });

  if (response.data?.success !== true) {
    throw new Error("Invalid order response");
  }

  return response.data.data;
}

// Create a purchase or gift order
export function createOrder(accessToken, items) {
  return orderRequest("post", "/orders", accessToken, {
    items,
  });
}

// Complete payment using the sandbox gateway
export function payOrder(accessToken, orderId) {
  return orderRequest("post", `/orders/${orderId}/pay`, accessToken, {
    simulateFailure: false,
  });
}

// Fetch order details
export function getOrder(accessToken, orderId, options) {
  return orderRequest(
    "get",
    `/orders/${orderId}`,
    accessToken,
    undefined,
    options,
  );
}

// Fetch current subscriptions
export function getSubscriptions(accessToken, options) {
  return orderRequest("get", "/subscriptions", accessToken, undefined, options);
}

// Fetch purchased gift cards
export function getSentGifts(accessToken, options) {
  return orderRequest("get", "/gifts/sent", accessToken, undefined, options);
}

// Redeem a gift code
export function redeemGift(accessToken, giftData) {
  return orderRequest("post", "/gifts/redeem", accessToken, giftData);
}
