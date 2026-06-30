class LikesController < ApplicationController
  before_action :set_post

  def create
    like = current_user.likes.build(post: @post)
    like.save
    redirect_to posts_path, notice: "Post deleted successfully."
  end

  def destroy
    current_user.likes.find_by(post: @post)&.destroy
    redirect_to posts_path, notice: "Post deleted successfully."
  end

  def set_post
    @post = Post.find(params[:post_id])
  end
end
