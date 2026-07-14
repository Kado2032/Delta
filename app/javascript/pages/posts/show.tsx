import { useState } from "react"
import { router, usePage } from "@inertiajs/react"
import { Heart, BadgeCheck, Trash2 } from "lucide-react"
import type { SharedProps } from "@/types"

type User = {
  id: number
  name: string
  avatar_url: string | null
}

type Post = {
  id: number
  body: string
  like_count: number
  comment_count: number
  liked: boolean
  user: User
}

type Comment = {
  id: number
  body: string
  created_at: string
  is_owner: boolean
  user: User
}

type Props = {
  post: Post
  comments: Comment[]
}

const AVATAR_GRADIENTS = [
  "from-violet-500 to-teal-400",
  "from-rose-400 to-orange-300",
  "from-sky-500 to-indigo-400",
  "from-emerald-400 to-cyan-400",
  "from-amber-400 to-pink-400",
]

function avatarGradient(userId: number): string {
  return AVATAR_GRADIENTS[userId % AVATAR_GRADIENTS.length]
}

function Avatar({ user }: { user: User }) {
  return (
    <button
      className={`h-10 w-10 rounded-full overflow-hidden bg-linear-to-br ${avatarGradient(user.id)} shrink-0 cursor-pointer`}
      onClick={() => router.visit(`/users/${user.id}`)}
    >
      {user.avatar_url && (
        <img src={user.avatar_url} alt="avatar" className="h-full w-full object-cover" />
      )}
    </button>
  )
}

export default function Show({ post, comments }: Props) {
  const { current_user_info } = usePage<SharedProps>().props
  const [body, setBody] = useState("")
  const [liked, setLiked] = useState(post.liked)
  const [likeCount, setLikeCount] = useState(post.like_count)

  const handleLike = () => {
    if (liked) {
      router.delete(`/posts/${post.id}/like`, {
        preserveScroll: true,
        onSuccess: () => { setLiked(false); setLikeCount(c => c - 1) }
      })
    } else {
      router.post(`/posts/${post.id}/like`, {}, {
        preserveScroll: true,
        onSuccess: () => { setLiked(true); setLikeCount(c => c + 1) }
      })
    }
  }

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault()
    if (!body.trim()) return
    router.post(`/posts/${post.id}/comments`, { comment: { body } }, {
      onSuccess: () => setBody("")
    })
  }

  const handleDeleteComment = (commentId: number) => {
    router.delete(`/posts/${post.id}/comments/${commentId}`, { preserveScroll: true })
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans max-w-2xl mx-auto border-x border-slate-200">
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="flex items-center gap-4 px-4 py-3">
          <button
            onClick={() => router.visit("/")}
            className="cursor-pointer p-1 rounded-full hover:bg-slate-100 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor">
              <path d="M560-240 320-480l240-240 56 56-184 184 184 184-56 56Z"/>
            </svg>
          </button>
          <h1 className="font-bold text-lg">投稿</h1>
        </div>
      </div>

      {/* 元の投稿 */}
      <div className="px-4 pt-4 pb-3 border-b border-slate-200">
        <div className="flex gap-3">
          <Avatar user={post.user} />
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <button
                className="font-bold text-slate-900 hover:underline cursor-pointer"
                onClick={() => router.visit(`/users/${post.user.id}`)}
              >
                {post.user.name}
              </button>
              <BadgeCheck className="h-4 w-4 text-violet-600 shrink-0" />
            </div>
            <p className="text-slate-500 text-sm">@{post.user.name}</p>
          </div>
        </div>
        <p className="mt-3 text-[17px] leading-relaxed whitespace-pre-wrap text-slate-900">{post.body}</p>
        <div className="flex items-center gap-6 mt-4 pt-3 border-t border-slate-100 text-slate-500 text-sm">
          <span>{comments.length}件のコメント</span>
          <span>{likeCount}件のいいね</span>
        </div>
        <div className="flex items-center mt-2 pt-2 border-t border-slate-100">
          <button
            className="flex items-center gap-1.5 hover:text-rose-600 group transition-colors"
            style={{ color: liked ? "#e879a0" : "#B7B7B7" }}
            onClick={handleLike}
          >
            <span className="p-1.5 rounded-full group-hover:bg-rose-50">
              <Heart className="h-5 w-5" />
            </span>
          </button>
        </div>
      </div>

      {/* コメント投稿フォーム */}
      <form onSubmit={handleComment} className="px-4 py-3 border-b border-slate-200 flex gap-3">
        <div className={`h-10 w-10 rounded-full overflow-hidden bg-linear-to-br ${avatarGradient(current_user_info?.id ?? 0)} shrink-0`}>
          {current_user_info?.avatar_url && (
            <img src={current_user_info.avatar_url} alt="avatar" className="h-full w-full object-cover" />
          )}
        </div>
        <div className="flex-1">
          <textarea
            className="w-full resize-none text-[15px] placeholder:text-slate-400 outline-none py-2"
            placeholder="返信する"
            rows={2}
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={!body.trim()}
              className="rounded-full bg-violet-600 text-white px-4 py-1.5 text-sm font-bold disabled:opacity-40 hover:bg-violet-700 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              返信
            </button>
          </div>
        </div>
      </form>

      {/* コメント一覧 */}
      <div>
        {comments.length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-sm">まだコメントはありません。</div>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="px-4 py-3 border-b border-slate-100 flex gap-3">
              <Avatar user={comment.user} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1 text-sm">
                    <button
                      className="font-bold text-slate-900 hover:underline cursor-pointer"
                      onClick={() => router.visit(`/users/${comment.user.id}`)}
                    >
                      {comment.user.name}
                    </button>
                    <BadgeCheck className="h-4 w-4 text-violet-600 shrink-0" />
                    <span className="text-slate-400 text-xs">
                      {new Date(comment.created_at).toLocaleDateString("ja-JP")}
                    </span>
                  </div>
                  {comment.is_owner && (
                    <button
                      className="text-slate-400 hover:text-red-500 transition-colors p-1 rounded-full hover:bg-red-50"
                      onClick={() => handleDeleteComment(comment.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                <p className="mt-1 text-[15px] text-slate-800 whitespace-pre-wrap">{comment.body}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
