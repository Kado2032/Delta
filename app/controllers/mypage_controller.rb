class MypageController < ApplicationController
  layout "inertia"
  def index
    avatar_url = current_user.avatar.attached? ? url_for(current_user.avatar) : nil
    banner_url = current_user.banner.attached? ? url_for(current_user.banner) : nil
    posts = current_user.posts.includes(:likes, user: { avatar_attachment: :blob }).order(created_at: :desc)
    liked_posts = Post.joins(:likes)
                      .where(likes: { user_id: current_user.id })
                      .includes(:likes, user: { avatar_attachment: :blob })
                      .order("likes.created_at DESC")

    render inertia: "mypage/index", props: {
      current_user_info: current_user.as_json(only: [ :id, :name, :email, :bio, :country, :home_page_url, :created_at ]).merge(
        avatar_url: avatar_url,
        banner_url: banner_url,
        following_count: current_user.following.count,
        followers_count: current_user.followers.count
      ),
      posts: serialize_posts(posts),
      liked_posts: serialize_posts(liked_posts)
    }
  end

  def update
    user_params = params.permit(:name, :bio, :country, :home_page_url, :avatar, :banner)
    if current_user.update(user_params)
      redirect_to mypage_index_path, notice: "User information updated successfully."
    else
      redirect_to mypage_index_path, inertia: { errors: current_user.errors.as_json }
    end
  end

  private

  def serialize_posts(posts)
    posts.map do |post|
      post.as_json(only: [ :id, :body ], methods: [ :like_count ]).merge(
        liked: post.liked_by?(current_user),
        user: {
          id: post.user.id,
          name: post.user.name,
          avatar_url: post.user.avatar.attached? ? url_for(post.user.avatar) : nil
        }
      )
    end
  end
end
