import { usePage } from "@inertiajs/react"
import Sidebar from "@/components/Sidebar"

type SharedProps = {
  current_user_info: {
    id: number
    name: string
    email: string
  } | null
}

type Props = {
  children: React.ReactNode
}

export default function Layout({ children }: Props) {
  const { current_user_info } = usePage<SharedProps>().props
  return (
    <div className="min-h-screen bg-[#f8f7f5]">
      <div className="flex max-w-4xl mx-auto">
        <Sidebar
          userName={current_user_info?.name ?? ""}
          userHandle="@kado_dev"
          userInitials={current_user_info?.name[0].toUpperCase() ?? ""}
        />
        <main className="flex-1 border-x border-gray-200 bg-white min-h-screen">
          {children}
        </main>
      </div>
    </div>
  )
}