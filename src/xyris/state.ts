import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "xyris-bloom-v2";

export const XYRIS_STAGES = 4;

export type IrisBloomSave = { stage: number; at: string; note: string };

export type IrisBloom = { stage: number; blooms: IrisBloomSave[] };

export function emptyIrisBloom(): IrisBloom {
  return { stage: 1, blooms: [] };
}

export function openIrisStage(bloom: IrisBloom): IrisBloom {
  if (bloom.stage >= XYRIS_STAGES) return bloom;
  const stage = bloom.stage + 1;
  const blooms = [{ stage, at: new Date().toISOString(), note: "opened a stage" }, ...bloom.blooms].slice(0, 24);
  return { stage, blooms };
}

export function closeIrisStage(bloom: IrisBloom): IrisBloom {
  if (bloom.stage <= 1) return bloom;
  const stage = bloom.stage - 1;
  const blooms = [{ stage, at: new Date().toISOString(), note: "folded a stage back" }, ...bloom.blooms].slice(0, 24);
  return { stage, blooms };
}

export function irisStageWords(stage: number): string {
  const words = ["a closed bud", "three falls", "falls and standards", "a full iris", "the bloom with its ring"];
  return words[stage] ?? "a bloom";
}

export function formatIrisWhen(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const hours = `${date.getHours()}`.padStart(2, "0");
  const mins = `${date.getMinutes()}`.padStart(2, "0");
  return `${hours}:${mins}`;
}

export async function loadIris(): Promise<IrisBloom> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return emptyIrisBloom();
  try {
    const parsed = JSON.parse(raw) as IrisBloom;
    if (!parsed || typeof parsed.stage !== "number" || !Array.isArray(parsed.blooms)) return emptyIrisBloom();
    const blooms = parsed.blooms
      .filter((row) => row && typeof row.stage === "number" && typeof row.at === "string")
      .map((row) => ({ stage: row.stage, at: row.at, note: typeof row.note === "string" ? row.note : "opened a stage" }));
    return { stage: parsed.stage, blooms };
  } catch {
    return emptyIrisBloom();
  }
}

export async function saveIris(bloom: IrisBloom): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(bloom));
}
