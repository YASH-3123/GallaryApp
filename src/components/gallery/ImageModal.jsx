import { useAppStore } from "../../store/useAppStore";
import CommentBox from "../interactions/CommentBox";
import EmojiBar from "../interactions/EmojiBar";

export default function ImageModal() {
  const image = useAppStore((s) => s.selectedImage);
  const clear = useAppStore((s) => s.clearSelectedImage);

  if (!image || !image.urls) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 overflow-y-auto">
      
      <button
        onClick={clear}
        className="fixed top-3 right-3 z-50 text-white text-xl"
      >
        ✕
      </button>

      <div className="max-w-5xl mx-auto p-4">
        
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-4 items-start">
          
          <div className="flex justify-center bg-black rounded-xl">
            <img
              src={image.urls.regular}
              alt=""
              className="
                w-full
                max-h-[75vh]
                object-contain
                rounded-xl
              "
            />
          </div>

          <div className="space-y-3">
            <EmojiBar imageId={image.id} />
            <CommentBox imageId={image.id} />
          </div>

        </div>
      </div>
    </div>
  );
}
