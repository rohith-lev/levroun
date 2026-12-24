import {freeModelAvailable,onVercel} from "./pip-gateway";
import "server-only";

function endpoint() {
  const value = process.env.PIP_MODEL_URL?.trim();
  const local = !process.env.VERCEL && (process.env.NODE_ENV === "development" || process.env.ALLOW_LOCAL_MONGO === "true");
  if (!value) return local ? "http://127.0.0.1:38971" : "";
  try {
    const url = new URL(value);
    if (url.username || url.password || url.hash || url.search) return "";
    if (url.protocol !== "https:" && !(local && url.protocol === "http:" && ["127.0.0.1","localhost"].includes(url.hostname))) return "";
    return url.href.replace(/\/+$/, "").replace(/\/v1$/, "");
  } catch { return ""; }
}

export const modelEndpoint = endpoint();
export const modelName = process.env.PIP_MODEL_NAME?.trim() || "pip";

export function modelHeaders() {
  const headers = new Headers({ "Content-Type": "application/json" });
  if (process.env.PIP_MODEL_API_KEY && modelEndpoint.startsWith("https://")) {
    headers.set("Authorization", "Bearer " + process.env.PIP_MODEL_API_KEY);
  }
  return headers;
}

export async function modelReady() {
  if(onVercel)return freeModelAvailable();
  if (!modelEndpoint) return false;
  try {
    const result = await fetch(modelEndpoint + "/v1/models", {
      headers: modelHeaders(), redirect:"error", cache:"no-store", signal:AbortSignal.timeout(3500)
    });
    if (!result.ok) return false;
    const {data} = await result.json();
    return Array.isArray(data) && data.some((model) => model?.id === modelName);
  } catch { return false; }
}
