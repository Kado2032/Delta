class CommentsController < ApplicationController
  def create
    post = Post.find(params[:post_id])
    comment = post.comments.build(comment_params.merge(user: current_user))
    if comment.save
      redirect_to post_path(post), notice: "コメントしました。"
    else
      redirect_to post_path(post), inertia: { errors: comment.errors.as_json }
    end
  end

  def destroy
    comment = current_user.comments.find(params[:id])
    comment.destroy!
    redirect_back fallback_location: post_path(params[:post_id])
  end

  private

  def comment_params
    params.expect(comment: [:body])
  end
end
