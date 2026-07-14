class NotificationsController < ApplicationController
  def index
    notifications = current_user.notifications
                                .includes(:actor, notifiable: [])
                                .recent
                                .limit(50)

    unread_count = current_user.notifications.unread.count

    render inertia: "notifications/index", props: {
      notifications: notifications.map { |n| serialize_notification(n) },
      unread_count: unread_count
    }

    current_user.notifications.unread.update_all(read: true)
  end

  private

  def serialize_notification(n)
    actor_avatar = n.actor.avatar.attached? ? url_for(n.actor.avatar) : nil

    post = case n.notifiable_type
           when "Post" then n.notifiable
           when "Comment" then n.notifiable.post
           end

    {
      id: n.id,
      notification_type: n.notification_type,
      read: n.read,
      created_at: n.created_at,
      actor: { id: n.actor.id, name: n.actor.name, avatar_url: actor_avatar },
      post: post ? { id: post.id, body: post.body } : nil
    }
  end
end
