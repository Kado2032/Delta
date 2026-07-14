class ApplicationController < ActionController::Base
  # Only allow modern browsers supporting webp images, web push, badges, import maps, CSS nesting, and CSS :has.
  allow_browser versions: :modern
  before_action :authenticate_user!
  before_action :set_inertia_shared_props

  # Changes to the importmap will invalidate the etag for HTML responses
  stale_when_importmap_changes

  def after_sign_out_path_for(resource_or_scope)
    root_path
  end

  def set_inertia_shared_props
    inertia_share(
      current_user_info: current_user&.as_json(only: %i[id name email])&.merge(
        avatar_url: current_user&.avatar&.attached? ? url_for(current_user.avatar) : nil,
        unread_notifications_count: current_user&.notifications&.unread&.count || 0
      )
    )
  end
end
