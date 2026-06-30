import { useForm } from "@inertiajs/react"

const INDIGO = "#6366f1"

type Post = {
  id: number
  body: string
}

type Props = {
  post: Post
}

export default function EditPost({ post }: Props) {
  const { data, setData, patch, processing, errors } = useForm({
    body: post.body,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    patch(`/posts/${post.id}`)
  }

  const remaining = 140 - data.body.length

  return (
    <div className="min-h-screen bg-[#f8f7f5] flex items-center justify-center">
      <div className="bg-white border border-gray-200 rounded-2xl p-8 w-full max-w-lg">

        <h1 className="text-base font-semibold text-[#1a1a2e] mb-6">投稿を編集</h1>

        <form onSubmit={handleSubmit}>
          <textarea
            value={data.body}
            onChange={(e) => setData("body", e.target.value)}
            rows={5}
            maxLength={140}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-300 resize-none outline-none focus:border-indigo-300 transition-colors"
          />
          {errors.body && (
            <p className="text-red-400 text-xs mt-1">{errors.body}</p>
          )}

          <div className="flex items-center justify-between mt-3">
            <span className={`text-xs ${remaining < 20 ? "text-red-400" : "text-gray-400"}`}>
              {remaining}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                className="px-4 py-2 text-sm text-gray-500 hover:bg-gray-100 rounded-xl transition-colors"
                onClick={() => window.history.back()}
              >
                キャンセル
              </button>
              <button
                type="submit"
                disabled={processing || data.body.trim().length === 0}
                className="px-4 py-2 text-sm font-medium text-white rounded-xl hover:opacity-90 disabled:opacity-40 transition-colors"
                style={{ background: INDIGO }}
              >
                保存する
              </button>
            </div>
          </div>
        </form>

      </div>
    </div>
  )
}