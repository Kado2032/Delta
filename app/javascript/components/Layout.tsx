import { usePage } from "@inertiajs/react"
import type { SharedProps } from "@/types"
import Sidebar from "@/components/Sidebar"

type Props = {
  children: React.ReactNode
}

export default function Layout({ children }: Props) {
  const { current_user_info } = usePage<SharedProps>().props
  const initials = current_user_info?.name?.[0]?.toUpperCase() ?? ""
  return (
    <div className="min-h-screen bg-[#f8f7f5]">
      <div className="flex max-w-4xl mx-auto">
        <Sidebar
          userName={current_user_info?.name ?? ""}
          userHandle="@kado_dev"
          userInitials={initials}
          avatarUrl={current_user_info?.avatar_url ?? null}
        />
        <main className="flex-1 border-x border-gray-200 bg-white min-h-screen">
          {children}
        </main>
      </div>
    </div>
  )
}