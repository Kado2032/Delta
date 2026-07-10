import { useForm } from "@inertiajs/react"

const INDIGO = "#6366f1"

type Props = {
  user_name: string
  avatar_url: string | null
};

export default function Postform({ user_name, avatar_url }: Props) {
  const { data, setData, post, processing, reset, errors } = useForm({
    body: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    post("/posts", {
      onSuccess: () => reset(),
      preserveScroll: true,
    })
  }

  const remaining = 140 - data.body.length

  return (
    <div className="flex gap-3 px-5 py-4 border-b border-gray-100 bg-[#fafafa]">
      <div
        className="w-9 h-9 rounded-lg overflow-hidden flex items-center justify-center text-xs font-semibold shrink-0"
        style={{ background: "#ededfd", color: INDIGO }}
      >
        {avatar_url ? (
          <img src={avatar_url} alt="avatar" className="h-full w-full object-cover" />
        ) : (
          user_name[0]
        )}
      </div>
      <div className="flex-1">
        <textarea
          value={data.body}
          onChange={(e) => setData("body", e.target.value)}
          placeholder="いまどうしてる？"
          rows={2}
          maxLength={140}
          className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-800 placeholder-gray-300 resize-none outline-none focus:border-indigo-300 transition-colors"
        />
        {errors.body && (
          <p className="text-red-400 text-xs mt-1">{errors.body}</p>
        )}
        <div className="flex items-center justify-end gap-3 mt-2">
          <span className={`text-xs ${remaining < 20 ? "text-red-400" : "text-gray-300"}`}>
            {remaining}
          </span>
          <button
            onClick={handleSubmit}
            disabled={processing || data.body.trim().length === 0}
            className="cursor-pointer text-white text-sm font-medium px-4 py-2 rounded-xl hover:opacity-90 disabled:opacity-40 transition-colors shrink-0"
            style={{ background: INDIGO }}
          >
            送信
          </button>
        </div>
      </div>
    </div>
  )
}
