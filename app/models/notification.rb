class Notification < ApplicationRecord
  belongs_to :user
  belongs_to :actor, class_name: "User"
  belongs_to :notifiable, polymorphic: true

  enum :notification_type, { like: 0, comment: 1, follow_post: 2 }

  scope :unread, -> { where(read: false) }
  scope :recent, -> { order(created_at: :desc) }
end
