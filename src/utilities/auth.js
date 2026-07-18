export const TOKEN_KEY = "journalTokenKey";
export const USER_KEY = "journalAdminUserKey";

export function getUserToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function loginAdminUser(userPayload) {
  localStorage.setItem(USER_KEY, JSON.stringify(userPayload));
  localStorage.setItem(TOKEN_KEY, userPayload?.authToken);
  window.location.href = "/admin";
}

export function logOutAdminUser() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  window.location.href = "/";
}
