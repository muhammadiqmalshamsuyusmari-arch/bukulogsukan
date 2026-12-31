// Contoh corak panggilan dalam index.html
const API_URL = window.APP_CONFIG?.appsScriptUrl || "";

async function syncFromCloud() {
  if (!API_URL) return;
  const res = await fetch(API_URL, { method: "GET" });
  const data = await res.json();
  if (data.ok) {
    // Kemas kini state inventory & logs dari Google Sheets
  }
}

async function postToCloud(payload) {
  if (!API_URL) return;
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  });
}