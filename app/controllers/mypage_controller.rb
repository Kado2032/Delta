class MypageController < ApplicationController
  layout "inertia"
  def index
    posts = Post.includes(:user, :likes).order(created_at: :desc)
    render inertia: "mypage/index", props: {
      current_user_info: current_user.as_json(only: [ :id, :name, :email ]),
      posts: posts.map { |post|
        post.as_json(
          only: [ :id, :body ],
          methods: [ :like_count ],
          include: { user: { only: [ :id, :name ] } }
        ).merge(liked: post.liked_by?(current_user))
      }
    }
  end
end
