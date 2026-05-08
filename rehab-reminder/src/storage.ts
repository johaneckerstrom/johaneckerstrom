import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY_PREFIX = "rehab:session:";

export interface Session {
  date: string; // "YYYY-MM-DD"
  time: string; // ISO timestamp of completion
  completedIds: string[];
}

function todayKey(): string {
  const d = new Date();
  const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  return KEY_PREFIX + date;
}

export async function getTodaySessions(): Promise<Session[]> {
  const raw = await AsyncStorage.getItem(todayKey());
  if (!raw) return [];
  return JSON.parse(raw) as Session[];
}

export async function saveSession(completedIds: string[]): Promise<void> {
  const existing = await getTodaySessions();
  const d = new Date();
  const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  existing.push({ date, time: d.toISOString(), completedIds });
  await AsyncStorage.setItem(todayKey(), JSON.stringify(existing));
}

export async function getAllSessions(): Promise<Session[]> {
  const keys = await AsyncStorage.getAllKeys();
  const sessionKeys = keys.filter((k) => k.startsWith(KEY_PREFIX));
  if (sessionKeys.length === 0) return [];
  const pairs = await AsyncStorage.multiGet(sessionKeys);
  return pairs
    .flatMap(([, val]) => (val ? (JSON.parse(val) as Session[]) : []))
    .sort((a, b) => b.time.localeCompare(a.time));
}
