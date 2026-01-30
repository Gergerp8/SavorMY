import AsyncStorage from "@react-native-async-storage/async-storage";

export async function cacheSet(key: string, value: any) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export async function cacheGet<T>(key: string): Promise<T | null> {
  const raw = await AsyncStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function cacheDel(key: string) {
  await AsyncStorage.removeItem(key);
}
