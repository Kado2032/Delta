import { useState } from "react"
import { router } from "@inertiajs/react"
import {
  MoreHorizontal,
  MessageCircle,
  Heart,
  BadgeCheck,
} from "lucide-react";

export type Post = {
  id: number
  // handle: string
  // time: string
  body: string
  // replies: number
  like_count: number
  liked: boolean
  user: {
    id: number
    name: string
  }
}

export type Props = {
  post: Post
  currentUserId: number
  onEdit: (post: Post) => void
}

export default function PostCard({ post, currentUserId, onEdit }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [editingPost, setEditingPost] = useState<Post | null>(null)
  
  const handleLikeToggle = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (post.liked) {
      router.delete(`/posts/${post.id}/like`, { preserveScroll: true })
    } else {
      router.post(`/posts/${post.id}/like`, { preserveScroll: true })
    }
  }

  const handleDestroy = (e: React.MouseEvent) => {
    e.stopPropagation()
    router.delete(`/posts/${post.id}`, {
      preserveScroll: true,
    })
  }

  const isOwner = post.user.id === currentUserId

  return (
    <article className="border-b border-slate-200 px-4 py-3 hover:bg-slate-50 transition-colors cursor-pointer">
      <div className="flex gap-3">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-violet-500 to-teal-400 flex-shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1 text-sm">
            <span className="font-bold text-slate-900 truncate">Kado</span>
            <BadgeCheck className="h-4 w-4 text-violet-600 flex-shrink-0" />
            <span className="text-slate-500 truncate">@{post.user.name}</span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-500">{0}</span>

            {/* 3点メニューボタン */}
            {isOwner && (
              <section className="relative">
                <button className="ml-auto text-slate-400 hover:text-violet-600 rounded-full px-1 hover:bg-violet-50" onClick={(e) => { e.stopPropagation(); setMenuOpen(prev => !prev) }}>
                  <MoreHorizontal className="h-4 w-4" />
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
              </section>
            )}
          </div>
          <p className="text-slate-800 text-[15px] leading-normal mt-0.5 whitespace-pre-wrap">
            {post.body}
          </p>
          <div className="flex items-center mt-3 max-w-md text-slate-500">
            <button className="flex items-center mr-5 gap-1.5 hover:text-teal-600 group">
              <span className="p-1.5 rounded-full group-hover:bg-teal-50">
                <MessageCircle className="h-4 w-4" />
              </span>
              <span className="text-xs">{0}</span>
            </button>
            <button className="flex items-center gap-1.5 hover:text-rose-600 group" style={{ color: post.liked ? "#e879a0" : "#B7B7B7" }} onClick={e => handleLikeToggle(e)}>
              <span className="p-1.5 rounded-full group-hover:bg-rose-50">
                <Heart className="h-4 w-4" />
              </span>
              <span className="text-xs">{post.like_count}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}