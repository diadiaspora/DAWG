import sendRequest from "./sendRequest";

const BASE_URL = "/api/orders";

export function create(orderData) {
  return sendRequest(BASE_URL, "POST", orderData);
}

export function getAll() {
  return sendRequest(BASE_URL);
}

export function updateStatus(orderId, status) {
  return sendRequest(`${BASE_URL}/${orderId}/status`, "PATCH", {
    status,
  });
}
