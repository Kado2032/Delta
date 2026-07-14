class PostsController < ApplicationController
  layout "inertia"
  before_action :set_post, only: %i[show edit update destroy]
  before_action :authorize_post!, only: %i[edit update destroy]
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

  def show
    avatar_url = @post.user.avatar.attached? ? url_for(@post.user.avatar) : nil
    comments = @post.comments.includes(user: { avatar_attachment: :blob }).order(created_at: :asc)

    render inertia: "posts/show", props: {
      post: @post.as_json(only: [ :id, :body ], methods: [ :like_count, :comment_count ]).merge(
        liked: @post.liked_by?(current_user),
        user: {
          id: @post.user.id,
          name: @post.user.name,
          avatar_url: avatar_url
        }
      ),
      comments: comments.map { |c|
        {
          id: c.id,
          body: c.body,
          created_at: c.created_at,
          is_owner: c.user_id == current_user.id,
          user: {
            id: c.user.id,
            name: c.user.name,
            avatar_url: c.user.avatar.attached? ? url_for(c.user.avatar) : nil
          }
        }
      }
    }
  end

  def create
    post = current_user.posts.build(post_params)
    if post.save
      current_user.followers.each do |follower|
        Notification.create!(
          user: follower,
          actor: current_user,
          notifiable: post,
          notification_type: :follow_post
        )
      end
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
    @post = Post.find(params[:id])
  end

  def authorize_post!
    redirect_to posts_path unless @post.user_id == current_user.id
  end

  def serialize_posts(posts)
    posts.map do |post|
      post.as_json(only: [ :id, :body ], methods: [ :like_count, :comment_count ]).merge(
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
