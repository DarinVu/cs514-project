import { StarRating } from "./StarRating";
import { timeAgo } from "@/lib/format";
import type { Comment, User } from "@/lib/types";

export function CommentList({
  comments,
  users,
  now,
}: {
  comments: Comment[];
  /** Authors, for name/emoji lookup. */
  users: User[];
  /** Reference time for the relative stamps, passed down by the page. */
  now: Date;
}) {
  if (comments.length === 0) {
    return (
      <p className="text-sm text-muted">
        No comments yet. Be the first to review this spot.
      </p>
    );
  }

  return (
    <ul className="space-y-4">
      {comments.map((comment) => {
        const author = users.find((u) => u.id === comment.userId);
        return (
          <li key={comment.id} className="flex gap-3">
            <span aria-hidden className="text-lg">
              {author?.emoji ?? "👤"}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 text-sm">
                <span className="font-medium">{author?.name ?? "Someone"}</span>
                <StarRating value={comment.rating} showNumber={false} />
                <span className="text-xs text-muted">
                  {timeAgo(comment.createdAt, now)}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted">{comment.body}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
