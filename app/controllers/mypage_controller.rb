class MypageController < ApplicationController
  layout "inertia"
  def index
    avatar_url = current_user.avatar.attached? ? url_for(current_user.avatar) : nil
    posts = current_user.posts.includes(:likes).order(created_at: :desc)
    render inertia: "mypage/index", props: {
      current_user_info: current_user.as_json(only: [ :id, :name, :email, :bio, :country, :home_page_url, :created_at ]).merge(
        avatar_url: avatar_url,
        following_count: current_user.following.count,
        followers_count: current_user.followers.count
      ),
      posts: posts.map { |post|
        post.as_json(only: [ :id, :body ], methods: [ :like_count ]).merge(
          liked: post.liked_by?(current_user),
          user: {
            id: current_user.id,
            name: current_user.name,
            avatar_url: avatar_url
          }
        )
      }
    }
  end

  def update
    user_params = params.permit(:name, :bio, :country, :home_page_url, :avatar)
    if current_user.update(user_params)
      redirect_to mypage_index_path, notice: "User information updated successfully."
    else
      redirect_to mypage_index_path, inertia: { errors: current_user.errors.as_json }
    end
  end
end
