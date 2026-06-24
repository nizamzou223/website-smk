// Inject Authorization header from localStorage token
export function getAuthHeaders(): Record<string, string> {
  const token = localStorage.getItem("smkn1_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}
