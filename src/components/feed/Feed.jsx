import FeedItem from "./FeedItem";
import { db } from "../../db/instant";

export default function Feed() {
  const { data } = db.useQuery({
    reactions: {},
    comments: {}
  });

  // Normalize + merge feed items
  const feedItems = [
    ...(data?.reactions || []).map((r) => ({
      id: r.id,
      createdAt: r.createdAt,
      text: `${r.user} reacted ${r.emoji} on this image`
    })),
    ...(data?.comments || []).map((c) => ({
      id: c.id,
      createdAt: c.createdAt,
      text: `${c.user} commented "${c.text}" on this image`
    }))
  ].sort((a, b) => b.createdAt - a.createdAt);

  return (
    <div className="
  bg-zinc-900 text-gray-200 rounded-lg p-4 w-full
  h-[60vh] lg:h-full
  overflow-y-auto no-scrollbar
">


      {feedItems.length === 0 && (
        <div className="text-sm text-gray-400 text-center py-8">
          Live feed is empty  
          <br />
          React or comment on an image to see activity here.
        </div>
      )}

      <div className="space-y-2">
        {feedItems.map((item) => (
          <FeedItem key={item.id} text={item.text} />
        ))}
      </div>

    </div>
  );
}
