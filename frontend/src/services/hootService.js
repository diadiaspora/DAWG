import sendRequest from "./sendRequest";

const BASE_URL = "/api/hoots";

function getGuestId() {
  let guestId = localStorage.getItem("dawgGuestId");

  if (!guestId) {
    guestId = crypto.randomUUID();
    localStorage.setItem("dawgGuestId", guestId);
  }

  return guestId;
}

export async function create(hootData) {
  return sendRequest(BASE_URL, "POST", hootData);
}

export async function index() {
  return sendRequest(BASE_URL);
}

export async function show(hootId) {
  return sendRequest(`${BASE_URL}/${hootId}`);
}

export async function comment(hootId, commentData) {
  return sendRequest(`${BASE_URL}/${hootId}/comments`, "POST", commentData);
}

export async function likeHoot(hootId) {
  return sendRequest(`/api/hoots/${hootId}/like`, "PUT", null, {
    "x-guest-id": getGuestId(),
  });
}

export async function unlikeHoot(hootId) {
  return sendRequest(`/api/hoots/${hootId}/unlike`, "PUT");
}

export async function likeComment(hootId, commentId) {
  return sendRequest(
    `/api/hoots/${hootId}/comments/${commentId}/like`,
    "PUT",
    null,
    { "x-guest-id": getGuestId() },
  );
}

export async function unlikeComment(hootId, commentId) {
  return sendRequest(
    `/api/hoots/${hootId}/comments/${commentId}/unlike`,
    "PUT",
  );
}

export async function getPaginated(
  page = 1,
  limit = 10,
  category = "",
  search = "",
  sort = "newest",
) {
  const query = new URLSearchParams({ page, limit, sort });

  if (category) {
    query.append("category", category);
  }

  if (search) {
    query.append("search", search);
  }

  return sendRequest(`${BASE_URL}/paginated?${query.toString()}`);
}