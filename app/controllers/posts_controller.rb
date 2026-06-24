class PostsController < ApplicationController
  def index
    render inertia: "posts/index"
  end
end
