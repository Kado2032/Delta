import { router } from "@inertiajs/react"

type UserItem = {
  id: number
  name: string
  bio: string | null
  avatar_url: string | null
}

type Props = {
  user_info: { id: number; name: string }
  users: UserItem[]
}

export default function Following({ user_info, users }: Props) {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans max-w-2xl mx-auto border-x border-slate-200">
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="flex items-center gap-4 px-4 py-3">
          <button
            onClick={() => router.visit(`/users/${user_info.id}`)}
            className="cursor-pointer p-1 rounded-full hover:bg-slate-100 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor">
              <path d="M560-240 320-480l240-240 56 56-184 184 184 184-56 56Z"/>
            </svg>
          </button>
          <h1 className="font-bold text-lg leading-tight">{user_info.name}</h1>
        </div>

        <div className="flex">
          <button
            onClick={() => router.visit(`/users/${user_info.id}/following`)}
            className="flex-1 py-4 text-sm font-bold relative text-violet-600"
          >
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 rounded-full bg-violet-600" />
            フォロー中
          </button>
          <button
            onClick={() => router.visit(`/users/${user_info.id}/followers`)}
            className="flex-1 py-4 text-sm text-slate-500 hover:bg-slate-50 transition-colors"
          >
            フォロワー
          </button>
        </div>
      </div>

      <div>
        {users.length > 0 ? (
          users.map((user) => (
            <button
              key={user.id}
              onClick={() => router.visit(`/users/${user.id}`)}
              className="w-full flex items-start gap-3 px-4 py-3 border-b border-slate-100 hover:bg-slate-50 transition-colors text-left cursor-pointer"
            >
              <div className="h-10 w-10 rounded-full overflow-hidden bg-linear-to-br from-violet-500 to-teal-400 shrink-0">
                {user.avatar_url && (
                  <img src={user.avatar_url} alt="avatar" className="h-full w-full object-cover" />
                )}
              </div>
              <div className="min-w-0">
                <p className="font-bold text-sm text-slate-900">{user.name}</p>
                {user.bio && (
                  <p className="text-sm text-slate-500 mt-0.5 line-clamp-2">{user.bio}</p>
                )}
              </div>
            </button>
          ))
        ) : (
          <div className="py-16 text-center text-slate-500 text-sm">
            まだフォローしているユーザーはいません。
          </div>
        )}
      </div>
    </div>
  )
}
