import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "xyris-local-v1";

export type XyrisState = { petals: number; lines: string[] };

export function xyrisAction(state: XyrisState): XyrisState {
  const petals = state.petals >= 6 ? 1 : state.petals + 1;
  return { petals, lines: [`Stage ${petals}`, ...state.lines].slice(0, 12) };
}

export async function loadXyris(): Promise<XyrisState> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return { petals: 1, lines: [] };
  try {
    const parsed = JSON.parse(raw) as XyrisState;
    if (!parsed || !Array.isArray(parsed.lines)) return { petals: 1, lines: [] };
    return parsed;
  } catch {
    return { petals: 1, lines: [] };
  }
}

export async function saveXyris(state: XyrisState): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(state));
}
