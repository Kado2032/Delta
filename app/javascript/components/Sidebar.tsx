import { router, usePage } from "@inertiajs/react"
import type { SharedProps } from "@/types"

const INDIGO = "#6366f1"

const NAV_ITEMS = [
  { label: "ホーム" },
  { label: "通知" },
  { label: "マイページ" },
]

type Props = {
  userName: string
  userHandle: string
  userInitials: string
  avatarUrl: string | null
}

export default function Sidebar({ userName, userHandle, userInitials, avatarUrl }: Props) {
  const { url, props } = usePage<SharedProps>()
  const unreadCount = props.current_user_info?.unread_notifications_count ?? 0

  const activeLabel = (() => {
    if (url.startsWith("/mypage")) return "マイページ"
    if (url.startsWith("/notifications")) return "通知"
    return "ホーム"
  })()

  const handleSignOut = (e: React.MouseEvent) => {
    e.preventDefault()
    fetch("/users/sign_out", {
      method: "DELETE",
      headers: {
        "X-CSRF-Token": document.querySelector('meta[name="csrf-token"]')?.getAttribute("content") ?? "",
      }
    }).then(() => {
      window.location.href = "/users/sign_in"
    })
  }

  const handleSidebarButton = (label: string) => {
    switch (label) {
      case "ホーム":
        router.get("/");
        break;
      case "通知":
        router.get("/notifications");
        break;
      case "マイページ":
        router.get("/mypage");
        break;
    }
  }

  return (
    <aside className="sticky top-0 h-screen w-52 shrink-0 flex flex-col justify-between px-3 py-5">
      <div>
        <div className="px-2 pb-5 text-xl font-bold tracking-tight text-[#1a1a2e]">
          Delta
        </div>

        <nav className="flex flex-col gap-0.5">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              className="cursor-pointer flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-colors w-full text-left"
              style={item.label === activeLabel
                ? { background: "#ededfd", color: INDIGO, fontWeight: 500 }
                : { color: "#555" }
              }
              onClick={() => handleSidebarButton(item.label)}
            >
              <span className="flex-1">{item.label}</span>
              {item.label === "通知" && unreadCount > 0 && (
                <span className="ml-auto text-xs font-bold text-white rounded-full px-1.5 py-0.5 min-w-[1.25rem] text-center leading-tight" style={{ background: INDIGO }}>
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </button>
          ))}
        </nav>

      </div>

      <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-gray-100 transition-colors">
        <div
          className="w-9 h-9 rounded-lg overflow-hidden flex items-center justify-center text-xs font-semibold shrink-0"
          style={{ background: "#ededfd", color: INDIGO }}
        >
          {avatarUrl ? (
            <img src={avatarUrl} alt="avatar" className="h-full w-full object-cover" />
          ) : (
            userInitials
          )}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#1a1a2e] truncate">{userName}</p>
          <p className="text-xs text-gray-400 truncate">{userName}</p>
        </div>
        <button className="cursor-pointer ml-3" onClick={handleSignOut}>
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h280v80H200Zm440-160-55-58 102-102H360v-80h327L585-622l55-58 200 200-200 200Z" /></svg>
        </button>
      </div>
    </aside>
  )
}
