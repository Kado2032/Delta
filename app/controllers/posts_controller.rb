class PostsController < ApplicationController
  def index
    render inertia: "posts/index", props: {
      current_user_info: current_user.as_json(only: [ :id, :name, :email ])
    }
  end
end
