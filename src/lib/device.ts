export function isLowSpecDevice(): boolean {
  if (typeof window === "undefined") return false;
  if (document.documentElement.classList.contains("low-spec")) return true;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const lowMem = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 3;
  const lowCores = typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2;
  const saveData = Boolean(nav.connection?.saveData);
  return lowMem || lowCores || saveData;
}
