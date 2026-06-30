import PostCard from "@/components/PostCard"

export type Post = {
  id: number
  // handle: string
  // time: string
  body: string
  // replies: number
  // likes: number
  // liked: boolean
  user: {
    id: number
    name: string
  }
}

type Props = {
  posts: Post[]
  currentUserId: number
  onEdit: (post: Post) => void
}

export default function Timeline({ posts, currentUserId, onEdit }: Props) {
  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-300">
        <p className="text-sm">まだ投稿がないわ</p>
      </div>
    )
  }

  return (
    <>
      {posts.map((post) => {
        return (<PostCard key={post.id} post={post} currentUserId={currentUserId} onEdit={onEdit} />
    )})}
    </>
  )
}
