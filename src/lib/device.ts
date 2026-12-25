export const LOW_SPEC_EVENT = "ashmiti:low-spec-change";
export const LOW_SPEC_STORAGE_KEY = "ashmiti-low-spec";

export function detectLowSpecHardware(): boolean {
  if (typeof window === "undefined") return false;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const lowMem = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 3;
  const lowCores = typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2;
  const saveData = Boolean(nav.connection?.saveData);
  return lowMem || lowCores || saveData;
}

export function isLowSpecDevice(): boolean {
  if (typeof window === "undefined") return false;
  if (document.documentElement.classList.contains("low-spec")) return true;
  try {
    const saved = localStorage.getItem(LOW_SPEC_STORAGE_KEY);
    if (saved === "on") return true;
    if (saved === "off") return false;
  } catch {
    // Ignore storage errors
  }
  return detectLowSpecHardware();
}

export function subscribeLowSpec(callback: () => void): () => void {
  window.addEventListener(LOW_SPEC_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(LOW_SPEC_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function getLowSpecSnapshot(): boolean {
  return document.documentElement.classList.contains("low-spec");
}

export function getServerLowSpecSnapshot(): boolean {
  return false;
}

export function toggleLowSpecMode(): boolean {
  const nextLowSpec = !document.documentElement.classList.contains("low-spec");
  document.documentElement.classList.toggle("low-spec", nextLowSpec);
  try {
    localStorage.setItem(LOW_SPEC_STORAGE_KEY, nextLowSpec ? "on" : "off");
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(new Event(LOW_SPEC_EVENT));
  return nextLowSpec;
}
