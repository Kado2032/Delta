class FollowsController < ApplicationController
  def create
    user = User.find(params[:user_id])
    current_user.following_relationships.create(following: user) unless current_user == user
    redirect_back fallback_location: root_path
  end

  def destroy
    user = User.find(params[:user_id])
    current_user.following_relationships.find_by(following: user)&.destroy
    redirect_back fallback_location: root_path
  end
end
