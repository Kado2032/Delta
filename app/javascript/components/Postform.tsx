const INDIGO = "#6366f1"

export default function Postform() {
  return(
    <div className="flex gap-3 px-5 py-4 border-b border-gray-100 bg-[#fafafa]">
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-semibold flex-shrink-0"
        style={{ background: "#ededfd", color: INDIGO }}
      >
        Ka
      </div>
      <div className="flex-1 flex gap-2 items-end">
        <textarea
          placeholder="いまどうしてる？"
          rows={2}
          className="flex-1 bg-white border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-800 placeholder-gray-300 resize-none outline-none focus:border-indigo-300 transition-colors"
        />
        <button
          className="cursor-pointer text-white text-sm font-medium px-4 py-2 rounded-xl hover:opacity-90 transition-colors flex-shrink-0"
          style={{ background: INDIGO }}
        >
          送信
        </button>
      </div>
    </div>
  )
}
