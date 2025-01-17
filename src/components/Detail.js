// src/components/Detail.js

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import '../styles/details.css';

const Detail = () => {
  const { id } = useParams();
  const [cocktail, setCocktail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCocktailDetail = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:3000/api/detail?id=${id}`);
        setCocktail(response.data.drinks[0]);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        setError('Error fetching cocktail detail');
      }
    };

    fetchCocktailDetail();
  }, []);

  return (
    <div className="details-container">
      <h1 className="details-heading">Detail View</h1>
      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}
      {cocktail && (
        <div>
          <img src={cocktail.image} alt={cocktail.name} className="cocktail-image" />
          <h2 className="cocktail-name">{cocktail.name}</h2>
          <p className="cocktail-category">Category: {cocktail.category}</p>
          <p className="cocktail-container">Container: {cocktail.container}</p>
          <p className="cocktail-instructions">Instructions: {cocktail.instructions}</p>
          <h3 className="ingredients-heading">Ingredients:</h3>
          <ul>
            {cocktail.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient.name}: {ingredient.measurement}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
  
};

export default Detail;
