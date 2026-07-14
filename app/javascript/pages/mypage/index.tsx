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
import EditProfile from "@/components/EditProfile"

const TABS = ["投稿", "返信", "いいね"]

type UserInfo = {
  id: number
  name: string
  email: string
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
  current_user_info: UserInfo
  posts: Post[]
  liked_posts: Post[]
}

type StatItemProps = {
  label: string
  value: number
  onClick: () => void
}

function StatItem({ label, value, onClick }: StatItemProps) {
  return (
    <button className="flex items-baseline gap-1 hover:underline cursor-pointer" onClick={onClick}>
      <span className="font-bold text-slate-900">{value}</span>
      <span className="text-slate-500 text-sm">{label}</span>
    </button>
  )
}

export default function Index({ posts, liked_posts, current_user_info }: Props) {
  const [activeTab, setActiveTab] = useState("投稿")
  const [editingPost, setEditingPost] = useState<Post | null>(null)
  const [isEditingProfile, setIsEditingProfile] = useState(false)

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans max-w-2xl mx-auto border-x border-slate-200">
      {/* ヘッダー */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="flex items-center gap-6 px-4 py-2">
          <div>
            <h1 className="font-bold text-lg leading-tight">{current_user_info.name}</h1>
            <p className="text-xs text-slate-500">{posts.length}件の投稿</p>
          </div>
        </div>
      </div>

      {/* バナー */}
      <div className="h-40 bg-linear-to-r from-indigo-500 via-violet-500 to-teal-400 overflow-hidden">
        {current_user_info.banner_url && (
          <img src={current_user_info.banner_url} alt="banner" className="h-full w-full object-cover" />
        )}
      </div>

      {/* プロフィール本体 */}
      <div className="px-4">
        <div className="flex justify-between items-end -mt-12">
          <div className="h-24 w-24 rounded-full border-4 border-white overflow-hidden bg-linear-to-br from-violet-500 to-teal-400">
            {current_user_info.avatar_url && (
              <img src={current_user_info.avatar_url} alt="avatar" className="h-full w-full object-cover" />
            )}
          </div>
          <button
            className="mt-14 rounded-full border border-slate-300 px-4 py-1.5 font-bold text-sm hover:bg-slate-100 cursor-pointer"
            onClick={() => setIsEditingProfile(true)}
          >
            プロフィールを編集
          </button>
        </div>

        <div className="mt-3">
          <div className="flex items-center gap-1">
            <h2 className="font-extrabold text-xl">{current_user_info.name}</h2>
            <BadgeCheck className="h-5 w-5 text-violet-600" />
          </div>
          <p className="text-slate-500 text-sm">@{current_user_info.name}</p>
        </div>

        <p className="mt-3 text-[15px] text-slate-800 leading-normal">
          {current_user_info.bio}
        </p>

        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm text-slate-500">
          <span className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            {current_user_info.country}
          </span>
          <span className="flex items-center gap-1">
            <LinkIcon className="h-4 w-4" />
            <a href={current_user_info.home_page_url} className="text-violet-600 hover:underline" target="_blank">
              Webページ
            </a>
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {current_user_info.created_at.slice(0, 4)}年{current_user_info.created_at.slice(5, 7)}月からアカウントを利用しています
          </span>
        </div>

        <div className="flex gap-4 mt-3">
          <StatItem
            label="フォロー中"
            value={current_user_info.following_count}
            onClick={() => router.visit(`/users/${current_user_info.id}/following`)}
          />
          <StatItem
            label="フォロワー"
            value={current_user_info.followers_count}
            onClick={() => router.visit(`/users/${current_user_info.id}/followers`)}
          />
        </div>
      </div>

      {/* タブ */}
      <div className="flex mt-3 border-b border-slate-200">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-4 text-sm font-bold relative hover:bg-slate-50 transition-colors ${
              activeTab === tab ? "text-slate-900" : "text-slate-500"
            }`}
          >
            {tab}
            {activeTab === tab && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 rounded-full bg-violet-600" />
            )}
          </button>
        ))}
      </div>

      {/* 投稿一覧 */}
      <div>
        {activeTab === "投稿" && (
          posts.length > 0 ? (
            posts.map((post) => (
              <PostCard key={post.id} post={post} currentUserId={current_user_info.id} onEdit={setEditingPost} />
            ))
          ) : (
            <div className="py-16 text-center text-slate-500 text-sm">まだ投稿がありません。</div>
          )
        )}
        {activeTab === "返信" && (
          <div className="py-16 text-center text-slate-500 text-sm">まだ返信はありません。</div>
        )}
        {activeTab === "いいね" && (
          liked_posts.length > 0 ? (
            liked_posts.map((post) => (
              <PostCard key={post.id} post={post} currentUserId={current_user_info.id} onEdit={setEditingPost} />
            ))
          ) : (
            <div className="py-16 text-center text-slate-500 text-sm">まだいいねした投稿はありません。</div>
          )
        )}
      </div>

      {/* プロフィール編集モーダル */}
      {isEditingProfile && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={() => setIsEditingProfile(false)}
        >
          <div
            className="bg-white rounded-2xl p-8 w-full max-w-lg shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-base font-semibold text-[#1a1a2e]">プロフィールを編集</h2>
            </div>
            <EditProfile user={current_user_info} onClose={() => setIsEditingProfile(false)} />
          </div>
        </div>
      )}

      {/* 編集モーダル */}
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
