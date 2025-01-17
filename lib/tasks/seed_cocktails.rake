# lib/tasks/seed_data.rake

namespace :db do
  desc 'Seed cocktails and ingredients from JSON file'
  task seed_cocktails: :environment do
    require 'json'

    json_data = File.read(Rails.root.join('/Users/dev/Documents/Projects/cocktail-recipe/cocktail-recipe-backend/cocktail_recipes.json'))
    cocktails_data = JSON.parse(json_data)

    cocktails_data.each do |cocktail_data|
      cocktail = Cocktail.create!(
        name: cocktail_data['name'],
        category: cocktail_data['category'],
        container: cocktail_data['container'],
        instructions: cocktail_data['instructions'],
        image: cocktail_data['image']
      )

      cocktail_data['ingredients'].each do |ingredient_data|
        cocktail.ingredients.create!(
          name: ingredient_data['name'],
          measurement: ingredient_data['measurement']
        )
      end
    end

    puts 'Seeding complete!'
  end
end
