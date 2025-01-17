class CreateCocktails < ActiveRecord::Migration[7.0]
  def change
    create_table :cocktails do |t|
      t.string :name, null: false
      t.string :category, null: false
      t.string :container, null: false
      t.text :instructions, null: false
      t.string :image, null: false

      t.timestamps
    end
  end
end
