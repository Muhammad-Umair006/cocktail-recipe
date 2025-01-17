# app/controllers/api/cocktails_controller.rb

module Api
  class CocktailsController < ApplicationController
    def search
      index = params.fetch(:index, 0).to_i
      limit = params.fetch(:limit, 10).to_i
      query = params[:query]

      cocktails = Cocktail.where('name ILIKE ?', "%#{query}%").offset(index).limit(limit)
      render json: { drinks: cocktails }, status: :ok
    end

    def detail
      cocktail = Cocktail.includes(:ingredients).find(params[:id])
      render json: { drinks: [cocktail.as_json(include: :ingredients)] }, status: :ok
    rescue ActiveRecord::RecordNotFound
      render json: { error: 'Cocktail not found' }, status: :not_found
    end
  end
end
