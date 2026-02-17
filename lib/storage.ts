import AsyncStorage from '@react-native-async-storage/async-storage';

// Centralized AsyncStorage helpers with safe JSON serialization/deserialization.
export async function setItem<T>(key: string, value: T) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export async function getItem<T>(key: string): Promise<T | null> {
  const rawValue = await AsyncStorage.getItem(key);
  if (!rawValue) {
    return null;
  }

  try {
    return JSON.parse(rawValue) as T;
  } catch {
    return null;
  }
}

export async function removeItem(key: string) {
  await AsyncStorage.removeItem(key);
}
