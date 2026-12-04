import { bookmarks } from "../../../../db/schema";
import { lessonListRoute } from "@/lib/toggle-route";

export const dynamic = "force-dynamic";
export const { GET, POST, DELETE } = lessonListRoute(bookmarks);
