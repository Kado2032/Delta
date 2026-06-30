const INDIGO = "#6366f1"

const AVATAR_COLORS = [
  { bg: "#ededfd", text: "#6366f1" },
  { bg: "#fde8f0", text: "#c2185b" },
  { bg: "#e8f5e9", text: "#2e7d32" },
  { bg: "#fff3e0", text: "#e65100" },
  { bg: "#e3f2fd", text: "#1565c0" },
]

const getAvatarColor = (name: string) =>
  AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length]

export type Post = {
  id: number
  name: string
  handle: string
  time: string
  body: string
  replies: number
  likes: number
  liked: boolean
}

type Props = {
  posts: Post[]
}

export default function Timeline({ posts }: Props) {
  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-300">
        <p className="text-sm">まだ投稿がないわ</p>
      </div>
    )
  }

  return (
    <>
      {posts.map((post) => {
        const color = getAvatarColor(post.name)
        const initials = post.name.slice(0, 2)
        return (
          <div
            key={post.id}
            className="flex gap-3 px-5 py-4 border-b border-gray-100 border-l-2 hover:bg-gray-50 cursor-pointer transition-all"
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
                <span className="text-sm font-semibold text-[#1a1a2e]">{post.name}</span>
                <span className="text-xs text-gray-400">{post.handle}</span>
                <span className="text-xs text-gray-300 ml-auto">{post.time}</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed mb-2.5">{post.body}</p>
              <div className="flex gap-5">
                <button className="flex items-center gap-1 text-xs text-gray-400 hover:text-indigo-400 transition-colors">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                  {post.replies}
                </button>
                <button
                  className="flex items-center gap-1 text-xs transition-colors"
                  style={{ color: post.liked ? "#e879a0" : "#9ca3af" }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill={post.liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
                  {post.likes}
                </button>
              </div>
            </div>
          </div>
        )
      })}
    </>
  )
}
