import Link from "next/link";
import { Card, CardTitle } from "@/components/Card";
import { FriendSearch } from "@/components/FriendSearch";
import { PageHeader } from "@/components/PageHeader";
import {
  getCurrentUser,
  getEateries,
  getFriendActivity,
  getFriends,
  getSuggestedFriends,
  getUsers,
} from "@/lib/data";
import { requestTimeNow, timeAgo } from "@/lib/format";
import type { FriendActivityKind } from "@/lib/types";

const ACTIVITY_ICON: Record<FriendActivityKind, string> = {
  checkin: "📍",
  review: "⭐",
  report: "⏱️",
};

export default async function FriendsPage() {
  const now = await requestTimeNow();
  const me = await getCurrentUser();
  const [friends, activity, suggested, eateries, users] = await Promise.all([
    getFriends(me.id),
    getFriendActivity(me.id),
    getSuggestedFriends(me.id),
    getEateries(),
    getUsers(),
  ]);

  const eateryName = (id: string) =>
    eateries.find((e) => e.id === id)?.name ?? id;
  const userName = (id: string) =>
    users.find((u) => u.id === id)?.name ?? "Someone";
  const userEmoji = (id: string) => users.find((u) => u.id === id)?.emoji ?? "👤";

  return (
    <>
      <PageHeader
        title="Friends"
        subtitle="See where people are eating, and who to follow next."
      />

      <div className="grid gap-5 lg:grid-cols-[1fr_18rem]">
        <Card>
          <CardTitle>Recent activity</CardTitle>
          {activity.length === 0 ? (
            <p className="text-sm text-muted">
              Nothing yet — add a few friends to fill this up.
            </p>
          ) : (
            <ul className="space-y-4">
              {activity.map((item) => (
                <li key={item.id} className="flex gap-3">
                  <span aria-hidden className="text-lg">
                    {userEmoji(item.userId)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm">
                      <span className="font-medium">
                        {userName(item.userId)}
                      </span>{" "}
                      <span className="text-muted">{item.detail} at</span>{" "}
                      <Link
                        href={`/eateries/${item.eateryId}`}
                        className="font-medium hover:text-accent"
                      >
                        {eateryName(item.eateryId)}
                      </Link>
                    </p>
                    <p className="text-xs text-muted">
                      <span aria-hidden>{ACTIVITY_ICON[item.kind]}</span>{" "}
                      {timeAgo(item.at, now)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <div className="space-y-5">
          <Card>
            <CardTitle>Find friends</CardTitle>
            <FriendSearch
              candidates={users.filter((u) => u.id !== me.id)}
              friendIds={me.friendIds}
            />
          </Card>

          <Card>
            <CardTitle>Your friends ({friends.length})</CardTitle>
            <ul className="space-y-2">
              {friends.map((friend) => (
                <li key={friend.id} className="flex items-center gap-2 text-sm">
                  <span aria-hidden>{friend.emoji}</span>
                  <span className="flex-1 truncate">{friend.name}</span>
                  <span className="text-xs text-muted">
                    {friend.favoriteEateryIds.length} favorites
                  </span>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <CardTitle>You might know</CardTitle>
            <p className="mb-3 text-xs text-muted">
              Placeholder ranking by mutual friends. The real recommender will
              also weigh where you both eat.
            </p>
            <ul className="space-y-2">
              {suggested.map((user) => (
                <li key={user.id} className="flex items-center gap-2 text-sm">
                  <span aria-hidden>{user.emoji}</span>
                  <span className="flex-1 truncate">{user.name}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
}
