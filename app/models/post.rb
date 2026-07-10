class Post < ApplicationRecord
  belongs_to :user
  has_many :likes, dependent: :destroy

  def like_count
    likes.count
  end

  def liked_by?(user)
    likes.any? { |like| like.user_id == user.id }
  end
end
