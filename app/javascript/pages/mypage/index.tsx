import { useState } from "react";
import {
  Calendar,
  MapPin,
  Link as LinkIcon,
  BadgeCheck,
} from "lucide-react";
import PostCard, {Post} from "@/components/PostCard";

const TABS = ["投稿", "返信", "いいね"];

type UserInfo = {
  id: number
  name: string
  email: string
}

type PostProps = {
  current_user_info: UserInfo
  posts: Post[]
  onEdit: (post: Post) => void
}

function StatItem({ label, value }) {
  return (
    <button className="flex items-baseline gap-1 hover:underline">
      <span className="font-bold text-slate-900">{value}</span>
      <span className="text-slate-500 text-sm">{label}</span>
    </button>
  );
}

export default function Index({ posts, current_user_info, onEdit }: PostProps) {
  const [activeTab, setActiveTab] = useState("投稿");

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans max-w-2xl mx-auto border-x border-slate-200">
      {/* ヘッダー */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="flex items-center gap-6 px-4 py-2">
          <div>
            <h1 className="font-bold text-lg leading-tight">Kado</h1>
            <p className="text-xs text-slate-500">128件の投稿</p>
          </div>
        </div>
      </div>

      {/* バナー */}
      <div className="h-40 bg-gradient-to-r from-indigo-500 via-violet-500 to-teal-400" />

      {/* プロフィール本体 */}
      <div className="px-4">
        <div className="flex justify-between items-end -mt-12">
          <div className="h-24 w-24 rounded-full border-4 border-white bg-gradient-to-br from-violet-500 to-teal-400" />
          <button className="mt-14 rounded-full border border-slate-300 px-4 py-1.5 font-bold text-sm hover:bg-slate-100">
            プロフィールを編集
          </button>
        </div>

        <div className="mt-3">
          <div className="flex items-center gap-1">
            <h2 className="font-extrabold text-xl">Kado</h2>
            <BadgeCheck className="h-5 w-5 text-violet-600" />
          </div>
          <p className="text-slate-500 text-sm">@kado_dev</p>
        </div>

        <p className="mt-3 text-[15px] text-slate-800 leading-normal">
          C++とグラフィックス出身、いまはRailsでSNSアプリを量産中。トレセン参加者。
          <span className="text-teal-600"> #RubyOnRails</span>
          <span className="text-teal-600"> #ゲームエンジン</span>
        </p>

        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm text-slate-500">
          <span className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            Japan
          </span>
          <span className="flex items-center gap-1">
            <LinkIcon className="h-4 w-4" />
            <a href="#" className="text-violet-600 hover:underline">
              sonicgarden.jp
            </a>
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            2024年4月からアカウントを利用しています
          </span>
        </div>

        <div className="flex gap-4 mt-3">
          <StatItem label="フォロー中" value={87} />
          <StatItem label="フォロワー" value={214} />
        </div>
      </div>

      {/* タブ */}
      <div className="flex mt-3 border-b border-slate-200">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-4 text-sm font-bold relative hover:bg-slate-50 transition-colors ${activeTab === tab ? "text-slate-900" : "text-slate-500"
              }`}
          >
            {tab}
            {activeTab === tab && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 rounded-full bg-violet-600" />
            )}
          </button>
        ))}
      </div>

      {/* 投稿一覧 */}
      <div>
        {activeTab === "投稿" && posts.length !== 0 ? (
          posts.map((post) => <PostCard key={post.id} post={post} currentUserId={current_user_info.id} onEdit={onEdit} />)
        ) : (
          <div className="py-16 text-center text-slate-500 text-sm">
            まだ何もないみたい。
          </div>
        )}
      </div>
    </div>
  );
}