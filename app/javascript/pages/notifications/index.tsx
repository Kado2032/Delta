import { router } from "@inertiajs/react"
import { Heart, MessageCircle, FileText } from "lucide-react"

type Actor = {
  id: number
  name: string
  avatar_url: string | null
}

type NotificationItem = {
  id: number
  notification_type: "like" | "comment" | "follow_post"
  read: boolean
  created_at: string
  actor: Actor
  post: { id: number; body: string } | null
}

type Props = {
  notifications: NotificationItem[]
  unread_count: number
}

const AVATAR_GRADIENTS = [
  "from-violet-500 to-teal-400",
  "from-rose-400 to-orange-300",
  "from-sky-500 to-indigo-400",
  "from-emerald-400 to-cyan-400",
  "from-amber-400 to-pink-400",
]

function avatarGradient(userId: number) {
  return AVATAR_GRADIENTS[userId % AVATAR_GRADIENTS.length]
}

function NotificationIcon({ type }: { type: NotificationItem["notification_type"] }) {
  if (type === "like") return <Heart className="h-4 w-4 text-rose-500" />
  if (type === "comment") return <MessageCircle className="h-4 w-4 text-teal-500" />
  return <FileText className="h-4 w-4 text-violet-500" />
}

function notificationMessage(type: NotificationItem["notification_type"]) {
  if (type === "like") return "あなたの投稿にいいねしました"
  if (type === "comment") return "あなたの投稿にコメントしました"
  return "新しい投稿をしました"
}

export default function Index({ notifications }: Props) {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans max-w-2xl mx-auto border-x border-slate-200">
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 py-3">
        <h1 className="font-bold text-lg">通知</h1>
      </div>

      {notifications.length === 0 ? (
        <div className="py-20 text-center text-slate-400 text-sm">まだ通知はありません。</div>
      ) : (
        notifications.map((n) => (
          <div
            key={n.id}
            className={`flex gap-3 px-4 py-3 border-b border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors ${!n.read ? "bg-violet-50/60" : ""}`}
            onClick={() => n.post && router.visit(`/posts/${n.post.id}`)}
          >
            {/* アイコン */}
            <div className="flex flex-col items-center gap-1 pt-1 w-8 shrink-0">
              <NotificationIcon type={n.notification_type} />
            </div>

            {/* コンテンツ */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <button
                  className={`h-8 w-8 rounded-full overflow-hidden bg-linear-to-br ${avatarGradient(n.actor.id)} shrink-0`}
                  onClick={(e) => { e.stopPropagation(); router.visit(`/users/${n.actor.id}`) }}
                >
                  {n.actor.avatar_url && (
                    <img src={n.actor.avatar_url} alt="avatar" className="h-full w-full object-cover" />
                  )}
                </button>
              </div>
              <p className="text-sm text-slate-800">
                <button
                  className="font-bold hover:underline"
                  onClick={(e) => { e.stopPropagation(); router.visit(`/users/${n.actor.id}`) }}
                >
                  {n.actor.name}
                </button>
                {"さんが" + notificationMessage(n.notification_type)}
              </p>
              {n.post && (
                <p className="mt-1 text-sm text-slate-400 line-clamp-1">{n.post.body}</p>
              )}
              <p className="mt-1 text-xs text-slate-400">
                {new Date(n.created_at).toLocaleDateString("ja-JP", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
          </div>
        ))
      )}
    </div>
  )
}
