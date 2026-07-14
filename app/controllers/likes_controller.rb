class LikesController < ApplicationController
  before_action :set_post

  def create
    like = current_user.likes.build(post: @post)
    if like.save && @post.user != current_user
      Notification.find_or_create_by(
        user: @post.user,
        actor: current_user,
        notifiable: @post,
        notification_type: :like
      )
    end
    redirect_back fallback_location: posts_path
  end

  def destroy
    current_user.likes.find_by(post: @post)&.destroy
    Notification.find_by(
      user: @post.user,
      actor: current_user,
      notifiable: @post,
      notification_type: :like
    )&.destroy
    redirect_back fallback_location: posts_path
  end

  def set_post
    @post = Post.find(params[:post_id])
  end
end
