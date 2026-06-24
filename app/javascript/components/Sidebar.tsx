const INDIGO = "#6366f1"

const NAV_ITEMS = [
  { label: "ホーム", active: true },
  { label: "通知", active: false },
  { label: "プロフィール", active: false },
]

type Props = {
  userName: string
  userHandle: string
  userInitials: string
}

export default function Sidebar({ userName, userHandle, userInitials }: Props) {
  return (
    <aside className="sticky top-0 h-screen w-48 flex-shrink-0 flex flex-col justify-between px-3 py-5">
      <div>
        <div className="px-2 pb-5 text-xl font-bold tracking-tight text-[#1a1a2e]">
          Po<span style={{ color: INDIGO }}>.</span>ster
        </div>

        <nav className="flex flex-col gap-0.5">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-colors w-full text-left"
              style={item.active
                ? { background: "#ededfd", color: INDIGO, fontWeight: 500 }
                : { color: "#555" }
              }
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          className="cursor-pointer mt-4 w-full rounded-xl py-2.5 text-sm font-medium text-white transition-colors hover:opacity-90"
          style={{ background: INDIGO }}
        >
          + 投稿する
        </button>
      </div>

      <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-gray-100 cursor-pointer transition-colors">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-semibold flex-shrink-0"
          style={{ background: "#ededfd", color: INDIGO }}
        >
          {userInitials}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#1a1a2e] truncate">{userName}</p>
          <p className="text-xs text-gray-400 truncate">{userHandle}</p>
        </div>
      </div>
    </aside>
  )
}
