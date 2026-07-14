class User < ApplicationRecord
  # Include default devise modules. Others available are:
  # :confirmable, :lockable, :timeoutable, :trackable and :omniauthable
  devise :database_authenticatable, :registerable,
         :recoverable, :rememberable, :validatable

  has_many :posts, dependent: :destroy
  has_many :likes, dependent: :destroy
  has_many :comments, dependent: :destroy
  has_many :notifications, dependent: :destroy
  has_many :sent_notifications, class_name: "Notification", foreign_key: :actor_id, dependent: :destroy

  has_many :following_relationships, class_name: "Follow", foreign_key: :follower_id, dependent: :destroy
  has_many :follower_relationships, class_name: "Follow", foreign_key: :following_id, dependent: :destroy
  has_many :following, through: :following_relationships
  has_many :followers, through: :follower_relationships

  def following?(user)
    following.include?(user)
  end

  has_one_attached :avatar
  has_one_attached :banner

  validates :avatar,
  content_type: [ "image/png", "image/jpeg", "image/webp" ],
  size: { less_than: 5.megabytes, message: "は5MB以内にしてください。" }

  validates :banner,
  content_type: [ "image/png", "image/jpeg", "image/webp" ],
  size: { less_than: 10.megabytes, message: "は10MB以内にしてください。" }

  validates :name, presence: true, uniqueness: true, length: { maximum: 50 }
end
