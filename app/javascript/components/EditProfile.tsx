import { useForm } from "@inertiajs/react"

type UserInfo = {
  id: number
  name: string
  bio: string
  country: string
  home_page_url: string
}

type Props = {
  user: UserInfo
  onClose?: () => void
}

const INDIGO = "#6366f1"

export default function EditProfile({ user, onClose }: Props) {
  const { data, setData, patch, processing, errors } = useForm({
    name: user.name,
    bio: user.bio ?? "",
    country: user.country ?? "",
    home_page_url: user.home_page_url ?? "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    patch(`/mypage/${user.id}`, {
      onSuccess: () => onClose?.(),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">名前</label>
        <input
          type="text"
          value={data.name}
          onChange={(e) => setData("name", e.target.value)}
          maxLength={50}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-indigo-300 transition-colors"
        />
        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">自己紹介</label>
        <textarea
          value={data.bio}
          onChange={(e) => setData("bio", e.target.value)}
          rows={4}
          maxLength={160}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 resize-none outline-none focus:border-indigo-300 transition-colors"
        />
        {errors.bio && <p className="text-red-400 text-xs mt-1">{errors.bio}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">場所</label>
        <input
          type="text"
          value={data.country}
          onChange={(e) => setData("country", e.target.value)}
          maxLength={100}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-indigo-300 transition-colors"
        />
        {errors.country && <p className="text-red-400 text-xs mt-1">{errors.country}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">ウェブサイト</label>
        <input
          type="url"
          value={data.home_page_url}
          onChange={(e) => setData("home_page_url", e.target.value)}
          placeholder="https://"
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-indigo-300 transition-colors"
        />
        {errors.home_page_url && <p className="text-red-400 text-xs mt-1">{errors.home_page_url}</p>}
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          className="px-4 py-2 text-sm text-gray-500 hover:bg-gray-100 rounded-xl transition-colors"
          onClick={() => onClose?.()}
        >
          キャンセル
        </button>
        <button
          type="submit"
          disabled={processing || data.name.trim().length === 0}
          className="px-5 py-2 text-sm font-medium text-white rounded-xl hover:opacity-90 disabled:opacity-40 transition-colors"
          style={{ background: INDIGO }}
        >
          保存する
        </button>
      </div>
    </form>
  )
}
