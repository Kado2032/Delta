class AddUsersToHomePage < ActiveRecord::Migration[8.1]
  def change
    add_column :users, :home_page_url, :string
  end
end
