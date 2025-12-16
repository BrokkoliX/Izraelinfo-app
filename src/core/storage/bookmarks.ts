import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "IZI_BOOKMARKS";

export async function getBookmarks(): Promise<number[]> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as number[];
  } catch {
    return [];
  }
}

export async function setBookmarks(ids: number[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify(Array.from(new Set(ids))));
}

export async function toggleBookmark(postId: number) {
  const ids = await getBookmarks();
  const next = ids.includes(postId) ? ids.filter((x) => x !== postId) : [postId, ...ids];
  await setBookmarks(next);
  return next;
}
