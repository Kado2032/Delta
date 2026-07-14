import { useState } from "react"
import Timeline, { type Post } from "@/components/Timeline"
import Postform from "@/components/Postform"
import EditPost from "@/components/EditPost"

const INDIGO = "#6366f1"

type UserInfo = {
  id: number
  name: string
  email: string
  avatar_url: string | null
}

type Props = {
  current_user_info: UserInfo
  posts: Post[]
  following_posts: Post[]
}

export default function Index({ current_user_info, posts, following_posts }: Props) {
  const [editingPost, setEditingPost] = useState<Post | null>(null)
  const [activeTab, setActiveTab] = useState<"recommended" | "following">("recommended")

  const displayedPosts = activeTab === "recommended" ? posts : following_posts

  return (
    <div className="min-h-screen bg-[#f8f7f5]">
      <div className="flex max-w-4xl mx-auto">

        <main className="flex-1 border-x border-gray-200 bg-white min-h-screen">
          <header className="sticky top-0 z-10 px-5 py-3 border-b border-gray-100 bg-white/90 backdrop-blur-sm">
            <h1 className="text-base font-semibold text-[#1a1a2e]">ホーム</h1>
          </header>

          <div className="flex border-b border-gray-100">
            <button
              className="flex-1 py-3 text-sm transition-colors border-b-2 font-medium cursor-pointer"
              style={activeTab === "recommended"
                ? { color: INDIGO, borderBottomColor: INDIGO }
                : { color: "#9ca3af", borderBottomColor: "transparent" }
              }
              onClick={() => setActiveTab("recommended")}
            >
              おすすめ
            </button>
            <button
              className="flex-1 py-3 text-sm transition-colors border-b-2 font-medium cursor-pointer hover:bg-gray-50"
              style={activeTab === "following"
                ? { color: INDIGO, borderBottomColor: INDIGO }
                : { color: "#9ca3af", borderBottomColor: "transparent" }
              }
              onClick={() => setActiveTab("following")}
            >
              フォロー中
            </button>
          </div>

          <Postform user_name={current_user_info.name} avatar_url={current_user_info.avatar_url} />

          {activeTab === "following" && following_posts.length === 0 ? (
            <div className="py-16 text-center text-gray-400 text-sm">
              フォロー中のユーザーの投稿がまだありません。
            </div>
          ) : (
            <Timeline
              posts={displayedPosts}
              currentUserId={current_user_info.id}
              onEdit={(post) => setEditingPost(post)}
            />
          )}
        </main>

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
              <button
                className="text-gray-400 hover:text-gray-600 transition-colors"
                onClick={() => setEditingPost(null)}
              >
                ✕
              </button>
            </div>
            <EditPost post={editingPost} onClose={() => setEditingPost(null)} />
          </div>
        </div>
      )}

    </div>
  )
}