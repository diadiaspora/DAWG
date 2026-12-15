import sendRequest from "./sendRequest";

const BASE_URL = "/api/google-drive";

export async function connectGoogleDrive() {
  const response = await sendRequest(`${BASE_URL}/connect`);

  if (!response.authorizationUrl) {
    throw new Error("Google authorization URL was not returned.");
  }

  window.location.href = response.authorizationUrl;
}

export async function getGoogleDriveStatus() {
  return sendRequest(`${BASE_URL}/status`);
}
