import sendRequest from "./sendRequest";
import { getToken } from "./authService";

const BASE_URL = "/api/google-drive";

// Connect the user's Google account.
export async function connectGoogleDrive() {
  const response = await sendRequest(`${BASE_URL}/connect`);

  if (!response.authorizationUrl) {
    throw new Error("Google authorization URL was not returned.");
  }

  window.location.href = response.authorizationUrl;
}

// Retrieve connection status.
export async function getGoogleDriveStatus() {
  return sendRequest(`${BASE_URL}/status`);
}

// Retrieve files from the user's DAWG folder.
export async function getGoogleDriveFiles() {
  return sendRequest(`${BASE_URL}/files`);
}

// Upload a file to the user's Google Drive.
export async function uploadGoogleDriveFile(file) {
  const formData = new FormData();
  formData.append("file", file);

  return sendRequest(`${BASE_URL}/files`, "POST", formData);
}

// Delete a file from the user's DAWG folder.
export async function deleteGoogleDriveFile(fileId) {
  return sendRequest(
    `${BASE_URL}/files/${encodeURIComponent(fileId)}`,
    "DELETE",
  );
}

// Download a file from the user's DAWG folder.
export async function downloadGoogleDriveFile(fileId, fileName = "download") {
  const response = await fetch(
    `${BASE_URL}/files/${encodeURIComponent(fileId)}/download`,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    },
  );

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "Unable to download file.");
  }

  const blob = await response.blob();
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;

  document.body.appendChild(link);
  link.click();
  link.remove();

  // Give the browser time to start the download.
  window.setTimeout(() => {
    window.URL.revokeObjectURL(url);
  }, 1000);
}
