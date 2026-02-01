// lib/api/edd.js
const EDD_SETTINGS_URL = "http://wp-headless-test.local/wp-json/edd/v1/settings";

export async function fetchEddSettings() {
  try {
    const res = await fetch(EDD_SETTINGS_URL);
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    const data = await res.json();
    return data.currency || "NGN";
  } catch (error) {
    console.error("fetchEddSettings error:", error);
    return "NGN";
  }
}
