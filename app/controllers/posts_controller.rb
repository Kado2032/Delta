class PostsController < ApplicationController
  layout "inertia"
  before_action :set_post, only: %i[edit update destroy]
  def index
    posts = Post.includes(:user).order(created_at: :desc)
    render inertia: "posts/index", props: {
      current_user_info: current_user.as_json(only: [ :id, :name, :email ]),
      posts: posts.as_json(
        only: [ :id, :body ],
        include: {
          user: { only: [ :id, :name ] }
        }
      )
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
      redirect_to posts_path, notice: "Post updated successfully."
    else
      redirect_to posts_path, inertia: { errors: @post.errors.as_json }
    end
  end

  def destroy
    @post.destroy
    redirect_to posts_path, notice: "Post deleted successfully."
  end

  private

  def post_params
    params.expect(post: %i[body])
  end

  def set_post
    @post = current_user.posts.find(params[:id])
  end
end
