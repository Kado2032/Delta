class PostsController < ApplicationController
  layout "inertia"
  before_action :set_post, only: %i[edit update destroy]
  def index
    posts = Post.includes(:likes, user: { avatar_attachment: :blob }).order(created_at: :desc)
    following_posts = Post.where(user: current_user.following)
                          .includes(:likes, user: { avatar_attachment: :blob })
                          .order(created_at: :desc)

    render inertia: "posts/index", props: {
      posts: serialize_posts(posts),
      following_posts: serialize_posts(following_posts)
    }
  end

  def create
    post = current_user.posts.build(post_params)
    if post.save
      redirect_to posts_path, notice: "Post created successfully."
    else
      redirect_to posts_path, inertia: { errors: post.errors.as_json }
    end
  end

  def edit
    render inertia: "posts/edit", props: {
      post: @post.as_json(only: [ :id, :body ])
    }
  end

  def update
    if @post.update(post_params)
      redirect_back fallback_location: posts_path, notice: "Post updated successfully."
    else
      redirect_to posts_path, inertia: { errors: @post.errors.as_json }
    end
  end

  def destroy
    @post.destroy!
    redirect_back fallback_location: posts_path, notice: "Post deleted successfully."
  end

  private

  def post_params
    params.expect(post: %i[body])
  end

  def set_post
    @post = current_user.posts.find(params[:id])
  end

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
