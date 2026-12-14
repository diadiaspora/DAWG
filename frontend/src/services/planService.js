import sendRequest from "./sendRequest";

const BASE_URL = "/api/plans";

export async function index() {
  return sendRequest(BASE_URL);
}

export async function create(planData) {
  return sendRequest(BASE_URL, "POST", planData);
}

export async function update(planId, planData) {
  console.log(planData);
  return sendRequest(`${BASE_URL}/${planId}`, "PUT", planData);
}

export async function show(planId) {
  return sendRequest(`${BASE_URL}/${planId}`, "GET");
}

export async function deletePlan(planId) {
  return sendRequest(`${BASE_URL}/${planId}`, "DELETE");
}

export async function getUserPlans() {
  return sendRequest(BASE_URL);
}

// Search Unsplash destination photos
export async function searchDestinationImages(city, country) {
  const params = new URLSearchParams({ city, country });

  return sendRequest(
    `${BASE_URL}/destination-images?${params.toString()}`,
    "GET",
  );
}

// Notify Unsplash when a photo is selected for a plan cover
export async function trackDestinationImageDownload(downloadLocation) {
  return sendRequest(`${BASE_URL}/destination-images/download`, "POST", {
    downloadLocation,
  });
}


// Get destination weather
export async function getDestinationWeather(city, country) {
  const params = new URLSearchParams({ city, country });

  return sendRequest(
    `${BASE_URL}/destination-weather?${params.toString()}`,
    "GET",
  );
}