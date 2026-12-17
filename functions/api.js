// Proxy /api -> Google Apps Script (pola sama seperti Pejuang Subuh).
// Ganti APPS_SCRIPT_URL dengan URL web app hasil deploy Code.gs.
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzkZefa3ABqO_KMIQw4K34hP4ZM3PKQq8eNrmqYp-xBSX4x89vqlqOfwbfi01l7HA7k2A/exec";
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const target = APPS_SCRIPT_URL + url.search;
  const init = { method: context.request.method, headers: { "Content-Type": "application/json" } };
  if (context.request.method === "POST") init.body = await context.request.text();
  const res = await fetch(target, init);
  return new Response(await res.text(), {
    status: res.status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
