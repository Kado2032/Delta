import { useForm } from "@inertiajs/react"
import { useState } from "react"

type UserInfo = {
  id: number
  name: string
  bio: string
  country: string
  home_page_url: string
  avatar_url: string | null
  banner_url: string | null
}

type Props = {
  user: UserInfo
  onClose?: () => void
}

const INDIGO = "#6366f1"

export default function EditProfile({ user, onClose }: Props) {
  const [avatarPreview, setAvatarPreview] = useState<string | null>(user.avatar_url)
  const [bannerPreview, setBannerPreview] = useState<string | null>(user.banner_url)
  const { data, setData, patch, processing, errors, setError, clearErrors } = useForm({
    name: user.name,
    bio: user.bio ?? "",
    country: user.country ?? "",
    home_page_url: user.home_page_url ?? "",
    avatar: null as File | null,
    banner: null as File | null,
  })

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) {
      setError("avatar", "5MB以内の画像を選択してください")
      return
    }
    clearErrors("avatar")
    setData("avatar", file)
    const url = URL.createObjectURL(file)
    setAvatarPreview((prev) => { if (prev?.startsWith("blob:")) URL.revokeObjectURL(prev); return url })
  }

  const handleBannerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 10 * 1024 * 1024) {
      setError("banner", "10MB以内の画像を選択してください")
      return
    }
    clearErrors("banner")
    setData("banner", file)
    const url = URL.createObjectURL(file)
    setBannerPreview((prev) => { if (prev?.startsWith("blob:")) URL.revokeObjectURL(prev); return url })
  }

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault()
    patch(`/mypage/${user.id}`, {
      forceFormData: true,
      onSuccess: () => onClose?.(),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* バナー */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">バナー画像</label>
        <label htmlFor="banner-upload" className="block cursor-pointer group relative">
          <div className="h-24 w-full rounded-xl overflow-hidden bg-linear-to-r from-indigo-500 via-violet-500 to-teal-400">
            {bannerPreview && (
              <img src={bannerPreview} alt="banner" className="h-full w-full object-cover" />
            )}
          </div>
          <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-white text-xs font-medium">画像を変更</span>
          </div>
        </label>
        <input id="banner-upload" type="file" accept="image/*" className="hidden" onChange={handleBannerChange} />
        {errors.banner && <p className="text-red-400 text-xs mt-1">{errors.banner}</p>}
      </div>

      {/* アバター */}
      <div className="flex flex-col items-center gap-2">
        <div className="relative">
          <div className="h-20 w-20 rounded-full overflow-hidden border-2 border-slate-200 bg-linear-to-br from-violet-500 to-teal-400">
            {avatarPreview && (
              <img src={avatarPreview} alt="avatar" className="h-full w-full object-cover" />
            )}
          </div>
          <label
            htmlFor="avatar-upload"
            className="absolute bottom-0 right-0 h-6 w-6 rounded-full bg-indigo-500 text-white flex items-center justify-center cursor-pointer text-xs hover:bg-indigo-600"
          >
            ＋
          </label>
        </div>
        <input
          id="avatar-upload"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleAvatarChange}
        />
        {errors.avatar && <p className="text-red-400 text-xs">{errors.avatar}</p>}
      </div>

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
