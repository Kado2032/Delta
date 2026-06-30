import { useState } from "react"
import { router } from "@inertiajs/react"
import type { Post } from "./Timeline"

const INDIGO = "#6366f1"

type Props = {
  post: Post
  currentUserId: number
  onEdit: (post: Post) => void
}

export default function PostCard({ post, currentUserId, onEdit }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)

  const AVATAR_COLORS = [
    { bg: "#ededfd", text: "#6366f1" },
    { bg: "#fde8f0", text: "#c2185b" },
    { bg: "#e8f5e9", text: "#2e7d32" },
    { bg: "#fff3e0", text: "#e65100" },
    { bg: "#e3f2fd", text: "#1565c0" },
  ]
  const color = AVATAR_COLORS[post.user.name.charCodeAt(0) % AVATAR_COLORS.length]
  const initials = post.user.name[0]

  const handleDestroy = (e: React.MouseEvent) => {
    e.stopPropagation()
    router.delete(`/posts/${post.id}`, {
      preserveScroll: true,
    })
  }

  const isOwner = post.user.id === currentUserId

  return (
    <div
      className="relative flex gap-3 px-5 py-4 border-b border-gray-100 border-l-2 hover:bg-gray-50 cursor-pointer transition-all"
      style={{ borderLeftColor: "transparent" }}
      onMouseEnter={(e) => (e.currentTarget.style.borderLeftColor = INDIGO)}
      onMouseLeave={(e) => (e.currentTarget.style.borderLeftColor = "transparent")}
    >
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-semibold flex-shrink-0"
        style={{ background: color.bg, color: color.text }}
      >
        {initials}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-1.5">
          <span className="text-sm font-semibold text-[#1a1a2e]">{post.user.name}</span>
          <span className="text-xs text-gray-400">test</span>
          <span className="text-xs text-gray-300 ml-auto">1min</span>

          {/* 3点メニューボタン */}
          {isOwner && (
            <div className="relative">
              <button
                className="text-gray-300 hover:text-gray-500 transition-colors px-1 rounded hover:bg-gray-100"
                onClick={(e) => {
                  e.stopPropagation()
                  setMenuOpen((prev) => !prev)
                }}
              >
                ···
              </button>

              {/* ドロップダウン */}
              {menuOpen && (
                <div className="absolute right-0 top-6 z-20 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden w-32">
                  <button
                    className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={() => {
                      setMenuOpen(false); onEdit(post)
                    }}
                  >
                    編集
                  </button>
                  <button
                    className="w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                    onClick={(e) => {
                      e.stopPropagation()
                      // 削除処理
                      setMenuOpen(false)
                      handleDestroy(e)
                    }}
                  >
                    削除
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <p className="text-sm text-gray-700 leading-relaxed mb-2.5 break-all">{post.body}</p>

        <div className="flex gap-5">
          <button className="flex items-center gap-1 text-xs text-gray-400 hover:text-indigo-400 transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
            1
          </button>
          <button
            className="flex items-center gap-1 text-xs transition-colors"
            style={{ color: "#e879a0" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
            1
          </button>
        </div>
      </div>
    </div>
  )
}