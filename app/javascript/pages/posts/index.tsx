import Sidebar from "@/components/Sidebar"
import Timeline, { type Post } from "@/components/Timeline"
import Postform from "@/components/Postform"

const INDIGO = "#6366f1"

const DUMMY_POSTS: Post[] = [
  { id: 1, name: "SonicGarden", handle: "@sonicgarden", time: "18分", body: "チームでのRails開発、やっぱりHotwireとInertia両方知っておくと選択肢広がるよね。状況によって使い分けがベスト。", replies: 5, likes: 41, liked: false },
  { id: 2, name: "GraphicsNerd", handle: "@gfx_nerd", time: "1時間", body: "DirectX12とVulkanのRHI抽象化、std::unique_ptrで所有権管理するの本当に気持ちいい。C++の醍醐味はここ。", replies: 2, likes: 18, liked: true },
  { id: 3, name: "Kado", handle: "@kado_dev", time: "2時間", body: "InertiaRails + React + TypeScriptの組み合わせ最高すぎる。APIいらずでRailsからpropsが直接渡せる。", replies: 3, likes: 24, liked: false },
  { id: 4, name: "Rustacean", handle: "@rust_chan", time: "3時間", body: "Rustのclapクレート使ってCLIツール作るの楽しすぎる。次はnagaでシェーダーコンパイラ作りたい。", replies: 8, likes: 63, liked: false },
]

type UserInfo = {
  id: number,
  name: string,
  email: string
};

type Props = {
  current_user_info: UserInfo
}

export default function Index({ current_user_info }: Props) {
  return (
    <div className="min-h-screen bg-[#f8f7f5]">
      <div className="flex max-w-4xl mx-auto">

        <Sidebar
          userName={current_user_info.name}
          userHandle="@kado_dev"
          userInitials={current_user_info.name[0].toUpperCase()}
        />

        <main className="flex-1 border-x border-gray-200 bg-white min-h-screen">
          <header className="sticky top-0 z-10 px-5 py-3 border-b border-gray-100 bg-white/90 backdrop-blur-sm">
            <h1 className="text-base font-semibold text-[#1a1a2e]">ホーム</h1>
          </header>

          {/* ホームタブ */}
          <div className="flex border-b border-gray-100">
            <button
              className="flex-1 py-3 text-sm transition-colors border-b-2 font-medium"
              style={{ color: INDIGO, borderBottomColor: INDIGO }}
            >
              おすすめ
            </button>
            <button className="flex-1 py-3 text-sm text-gray-400 hover:bg-gray-50 transition-colors border-b-2 border-transparent">
              フォロー中
            </button>
          </div>

          {/* 投稿フォーム */}
          <Postform />

          {/* タイムライン */}
          <Timeline posts={DUMMY_POSTS} />
        </main>

      </div>
    </div>
  )
}
