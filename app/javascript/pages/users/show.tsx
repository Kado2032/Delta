import { useState } from "react"
import { router } from "@inertiajs/react"
import {
  Calendar,
  MapPin,
  Link as LinkIcon,
  BadgeCheck,
} from "lucide-react"
import PostCard, { type Post } from "@/components/PostCard"
import EditPost from "@/components/EditPost"

type UserInfo = {
  id: number
  name: string
  bio: string
  country: string
  home_page_url: string
  created_at: string
  avatar_url: string | null
  banner_url: string | null
  following_count: number
  followers_count: number
}

type Props = {
  user_info: UserInfo
  posts: Post[]
  is_following: boolean
  is_own_profile: boolean
  current_user_info: { id: number }
}

export default function Show({ user_info, posts, is_following, is_own_profile, current_user_info }: Props) {
  const [editingPost, setEditingPost] = useState<Post | null>(null)
  const [following, setFollowing] = useState(is_following)
  const [followersCount, setFollowersCount] = useState(user_info.followers_count)

  const handleFollow = () => {
    if (following) {
      router.delete(`/users/${user_info.id}/follow`, {
        preserveScroll: true,
        onSuccess: () => {
          setFollowing(false)
          setFollowersCount(c => c - 1)
        }
      })
    } else {
      router.post(`/users/${user_info.id}/follow`, {}, {
        preserveScroll: true,
        onSuccess: () => {
          setFollowing(true)
          setFollowersCount(c => c + 1)
        }
      })
    }
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans max-w-2xl mx-auto border-x border-slate-200">
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="flex items-center gap-6 px-4 py-2">
          <div>
            <h1 className="font-bold text-lg leading-tight">{user_info.name}</h1>
            <p className="text-xs text-slate-500">{posts.length}件の投稿</p>
          </div>
        </div>
      </div>

      <div className="h-40 bg-linear-to-r from-indigo-500 via-violet-500 to-teal-400 overflow-hidden">
        {user_info.banner_url && (
          <img src={user_info.banner_url} alt="banner" className="h-full w-full object-cover" />
        )}
      </div>

      <div className="px-4">
        <div className="flex justify-between items-end -mt-12">
          <div className="h-24 w-24 rounded-full border-4 border-white overflow-hidden bg-linear-to-br from-violet-500 to-teal-400">
            {user_info.avatar_url && (
              <img src={user_info.avatar_url} alt="avatar" className="h-full w-full object-cover" />
            )}
          </div>
          {!is_own_profile && (
            <button
              className={`mt-14 rounded-full border px-4 py-1.5 font-bold text-sm transition-colors cursor-pointer ${
                following
                  ? "border-slate-300 bg-white text-slate-900 hover:bg-red-50 hover:border-red-300 hover:text-red-500"
                  : "bg-slate-900 text-white border-slate-900 hover:bg-slate-700"
              }`}
              onClick={handleFollow}
            >
              {following ? "フォロー中" : "フォローする"}
            </button>
          )}
        </div>

        <div className="mt-3">
          <div className="flex items-center gap-1">
            <h2 className="font-extrabold text-xl">{user_info.name}</h2>
            <BadgeCheck className="h-5 w-5 text-violet-600" />
          </div>
          <p className="text-slate-500 text-sm">@{user_info.name}</p>
        </div>

        {user_info.bio && (
          <p className="mt-3 text-[15px] text-slate-800 leading-normal">{user_info.bio}</p>
        )}

        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm text-slate-500">
          {user_info.country && (
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {user_info.country}
            </span>
          )}
          {user_info.home_page_url && (
            <span className="flex items-center gap-1">
              <LinkIcon className="h-4 w-4" />
              <a href={user_info.home_page_url} className="text-violet-600 hover:underline" target="_blank">
                Webページ
              </a>
            </span>
          )}
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {user_info.created_at.slice(0, 4)}年{user_info.created_at.slice(5, 7)}月からアカウントを利用しています
          </span>
        </div>

        <div className="flex gap-4 mt-3">
          <button
            className="flex items-baseline gap-1 hover:underline cursor-pointer"
            onClick={() => router.visit(`/users/${user_info.id}/following`)}
          >
            <span className="font-bold text-slate-900">{user_info.following_count}</span>
            <span className="text-slate-500 text-sm">フォロー中</span>
          </button>
          <button
            className="flex items-baseline gap-1 hover:underline cursor-pointer"
            onClick={() => router.visit(`/users/${user_info.id}/followers`)}
          >
            <span className="font-bold text-slate-900">{followersCount}</span>
            <span className="text-slate-500 text-sm">フォロワー</span>
          </button>
        </div>
      </div>

      <div className="flex mt-3 border-b border-slate-200">
        <div className="flex-1 py-4 text-sm font-bold relative text-slate-900">
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 rounded-full bg-violet-600" />
          投稿
        </div>
      </div>

      <div>
        {posts.length > 0 ? (
          posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              currentUserId={current_user_info.id}
              onEdit={setEditingPost}
            />
          ))
        ) : (
          <div className="py-16 text-center text-slate-500 text-sm">
            まだ何もないみたい。
          </div>
        )}
      </div>

      {editingPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={() => setEditingPost(null)}
        >
          <div
            className="bg-white rounded-2xl p-8 w-full max-w-lg shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-base font-semibold text-[#1a1a2e]">投稿を編集</h2>
            </div>
            <EditPost post={editingPost} onClose={() => setEditingPost(null)} />
          </div>
        </div>
      )}
    </div>
  )
}
