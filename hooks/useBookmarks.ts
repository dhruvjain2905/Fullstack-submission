import BookmarkService, {
  BookmarkWithResource,
} from "@/lib/services/bookmark-service";
import { useCallback, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

type LocalBookmark = BookmarkWithResource & { isSaved: boolean };

export function useBookmarks() {
  const { user } = useAuth();

  const [savedItemIds, setSavedItemIds] = useState<string[]>([]);
  const [savedItems, setSavedItems] = useState<LocalBookmark[]>([]);
  const bookmarkService = new BookmarkService();

  useEffect(() => {
    if (!user?.id) return;
    bookmarkService
      .getBookmarksByUserId(user.id)
      .then((data) => setSavedItems(data.map((b) => ({ ...b, isSaved: true }))))
      .catch((e) => console.error("Failed to fetch bookmarks:", e));
  }, [user?.id, savedItemIds]);

  const toggleBookmark = useCallback(
    async (resourceId: string) => {
      if (!user) return;

      const currentlySaved = savedItems.find(
        (b) => b.resource_id === resourceId
      )?.isSaved;

      try {
        if (currentlySaved) {
          setSavedItemIds((prev) => prev.filter((id) => id !== resourceId));
          await bookmarkService.removeBookmark(user.id, resourceId);
        } else {
          setSavedItemIds((prev) => [...prev, resourceId]);
          await bookmarkService.addBookmark(user.id, resourceId);
        }
      } catch (e) {
        console.error("Bookmark toggle failed:", e);
      }
    },
    [user, savedItems]
  );

  return { savedItemIds, savedItems, toggleBookmark };
}
