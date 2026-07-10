export type FlashData = {
  notice?: string
  alert?: string
}

export type UserInfo = {
  id: number
  name: string
  email: string
  avatar_url: string | null
}

export type SharedProps = {
  current_user_info: UserInfo | null
}
