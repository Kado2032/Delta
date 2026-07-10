class User < ApplicationRecord
  # Include default devise modules. Others available are:
  # :confirmable, :lockable, :timeoutable, :trackable and :omniauthable
  devise :database_authenticatable, :registerable,
         :recoverable, :rememberable, :validatable

  has_many :posts, dependent: :destroy
  has_many :likes, dependent: :destroy

  has_one_attached :avatar

  validates :avatar,
  content_type: [ "image/png", "image/jpeg", "image/webp" ],
  size: { less_than: 5.megabytes, message: "は5MB以内にしてください。" }

  validates :name, presence: true, uniqueness: true, length: { maximum: 50 }
end
