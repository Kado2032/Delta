import { useState } from "react"
import Sidebar from "@/components/Sidebar"
import Timeline, { type Post } from "@/components/Timeline"
import Postform from "@/components/Postform"
import EditPost from "@/components/EditPost"

const INDIGO = "#6366f1"

type UserInfo = {
  id: number
  name: string
  email: string
}

type Props = {
  current_user_info: UserInfo
  posts: Post[]
}

export default function Index({ current_user_info, posts }: Props) {
  const [editingPost, setEditingPost] = useState<Post | null>(null)

  return (
    <div className="min-h-screen bg-[#f8f7f5]">
      <div className="flex max-w-4xl mx-auto">

        <Sidebar
          userName={current_user_info.name}
          userHandle="@kado_dev"
          userInitials={current_user_info.name[0].toUpperCase()}
        />

        <main className="flex-1 border-x border-gray-200 bg-white min-h-screen">
          <header className="sticky top-0 z-10 px-5 py-3 border-b border-gray-100 bg-white/90 backdrop-blur-sm">
            <h1 className="text-base font-semibold text-[#1a1a2e]">ホーム</h1>
          </header>

          <div className="flex border-b border-gray-100">
            <button
              className="flex-1 py-3 text-sm transition-colors border-b-2 font-medium"
              style={{ color: INDIGO, borderBottomColor: INDIGO }}
            >
              おすすめ
            </button>
            <button className="flex-1 py-3 text-sm text-gray-400 hover:bg-gray-50 transition-colors border-b-2 border-transparent">
              フォロー中
            </button>
          </div>

          <Postform user_name={current_user_info.name} />

          <Timeline
            posts={posts}
            currentUserId={current_user_info.id}
            onEdit={(post) => setEditingPost(post)}
          />
        </main>

      </div>

      {/* モーダル */}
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