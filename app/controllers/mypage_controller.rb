class MypageController < ApplicationController
  layout "inertia"
  def index
    posts = current_user.posts.includes(:user, :likes).order(created_at: :desc)
    render inertia: "mypage/index", props: {
      current_user_info: current_user.as_json(only: [ :id, :name, :email, :bio, :country, :home_page_url, :created_at ]),
      posts: posts.map { |post|
        post.as_json(
          only: [ :id, :body ],
          methods: [ :like_count ],
          include: { user: { only: [ :id, :name ] } }
        ).merge(liked: post.liked_by?(current_user))
      }
    }
  end

  def update
    user_params = params.expect(mypage: %i[name bio country home_page_url])
    if current_user.update(user_params)
      redirect_back fallback_location: mypage_path, notice: "User information updated successfully."
    else
      redirect_to mypage_path, inertia: { errors: current_user.errors.as_json }
    end
  end
end
