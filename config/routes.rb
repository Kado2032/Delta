Rails.application.routes.draw do
  devise_for :users, controllers: {
    registrations: "users/registrations"
  }

  # Redirect to localhost from 127.0.0.1 to use same IP address with Vite server
  constraints(host: "127.0.0.1") do
    get "(*path)", to: redirect { |params, req| "#{req.protocol}localhost:#{req.port}/#{params[:path]}" }
  end

  root "posts#index"
  resources :posts, only: %i[index show create edit update destroy] do
    resource :like, only: %i[create destroy], controller: "likes"
    resources :comments, only: %i[create destroy]
  end

  resources :mypage, only: %i[index update]
  resources :notifications, only: [:index]

  resources :users, only: [:show] do
    resource :follow, only: [ :create, :destroy ], controller: "follows"
    member do
      get :following
      get :followers
    end
  end
end
