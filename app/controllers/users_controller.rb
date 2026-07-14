class UsersController < ApplicationController
  def show
    user = User.find(params[:id])
    avatar_url = user.avatar.attached? ? url_for(user.avatar) : nil
    banner_url = user.banner.attached? ? url_for(user.banner) : nil
    posts = user.posts.includes(:likes).order(created_at: :desc)

    render inertia: "users/show", props: {
      user_info: user.as_json(only: [ :id, :name, :bio, :country, :home_page_url, :created_at ]).merge(
        avatar_url: avatar_url,
        banner_url: banner_url,
        following_count: user.following.count,
        followers_count: user.followers.count
      ),
      posts: posts.map { |post|
        post.as_json(only: [ :id, :body ], methods: [ :like_count ]).merge(
          liked: post.liked_by?(current_user),
          user: {
            id: user.id,
            name: user.name,
            avatar_url: avatar_url
          }
        )
      },
      is_following: current_user.following?(user),
      is_own_profile: current_user.id == user.id
    }
  end

  def following
    user = User.find(params[:id])
    users = user.following.order(:name)

    render inertia: "users/following", props: {
      user_info: user.as_json(only: [ :id, :name ]),
      users: users.map { |u|
        {
          id: u.id,
          name: u.name,
          bio: u.bio,
          avatar_url: u.avatar.attached? ? url_for(u.avatar) : nil
        }
      }
    }
  end

  def followers
    user = User.find(params[:id])
    users = user.followers.order(:name)

    render inertia: "users/followers", props: {
      user_info: user.as_json(only: [ :id, :name ]),
      users: users.map { |u|
        {
          id: u.id,
          name: u.name,
          bio: u.bio,
          avatar_url: u.avatar.attached? ? url_for(u.avatar) : nil
        }
      }
    }
  end
end
