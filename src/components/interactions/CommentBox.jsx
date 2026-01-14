import { useState } from "react";
import { db } from "../../db/instant";
import { useAppStore } from "../../store/useAppStore";

export default function CommentBox({ imageId }) {
  const [text, setText] = useState("");
  const user = useAppStore((s) => s.user);

  const { data } = db.useQuery({
    comments: {
      $: { where: { imageId } }
    }
  });

  const submit = () => {
    if (!text.trim()) return;

    const id = crypto.randomUUID();

    db.transact(
      db.tx.comments[id].update({
        imageId,
        text,
        user,
        createdAt: Date.now()
      })
    );

    setText("");
  };

  return (
    <div className="bg-zinc-900 rounded-lg p-3 space-y-3">
      
      {/* Comment list */}
      <div className="max-h-48 overflow-y-auto space-y-2">
        {data?.comments?.map((c) => (
          <div
            key={c.id}
            className="bg-black/40 border border-white/10 rounded-md px-3 py-2 text-sm text-gray-200"
          >
            <span className="font-semibold text-gray-300">
              {c.user}
            </span>
            <span className="ml-2 text-gray-200">{c.text}</span>
          </div>
        ))}
      </div>

      {/* Input */}
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}
        placeholder="Write a comment..."
        className="
          w-full
          bg-black
          text-gray-200
          placeholder-gray-500
          border border-white/10
          rounded-md
          px-3 py-2
          outline-none
          focus:ring-1 focus:ring-white/20
        "
      />

      {/* Send button */}
      <button
        onClick={submit}
        className="
          text-sm
          text-blue-400
          hover:text-blue-300
          self-end
        "
      >
        Send
      </button>
    </div>
  );
}
