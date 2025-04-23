import { supabase } from "../supabase";

export interface BookmarkWithResource {
  resource_id: string;
  resources: {
    title: string;
    content: string;
    url: string;
  };
}

export default class BookmarkService {
  async getBookmarksByUserId(userId: string): Promise<BookmarkWithResource[]> {
    const { data: bmData, error: bmErr } = await supabase
      .from("user_bookmarks")
      .select("resource_id")
      .eq("user_id", userId);

    if (bmErr) throw bmErr;
    if (!bmData || bmData.length === 0) return [];

    const resourceIds = bmData.map((b) => b.resource_id);

    const { data: resData, error: resErr } = await supabase
      .from("resources")
      .select("id, title, content, url")
      .in("id", resourceIds);

    if (resErr) throw resErr;

    return bmData.map((b) => {
      const match = resData!.find((r) => r.id === b.resource_id)!;
      return {
        resource_id: b.resource_id,
        resources: {
          title: match.title,
          content: match.content,
          url: match.url,
        },
      };
    });
  }

  async addBookmark(userId: string, resourceId: string) {
    const { error } = await supabase
      .from("user_bookmarks")
      .insert({ user_id: userId, resource_id: resourceId });
    if (error) throw error;
  }

  async removeBookmark(userId: string, resourceId: string) {
    const { error } = await supabase
      .from("user_bookmarks")
      .delete()
      .eq("user_id", userId)
      .eq("resource_id", resourceId);
    if (error) throw error;
  }
}
