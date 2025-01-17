// src/components/Index.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/index.css';
import { Link } from 'react-router-dom';

const Index = () => {
  const [cocktails, setCocktails] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCocktails = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:3000/api/search?query=${query}`);
        setCocktails(response.data.drinks);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        setError('Error fetching data');
      }
    };

    fetchCocktails();
  }, [query]);

  const handleSearch = (event) => {
    setQuery(event.target.value);
  };

  return (
    <div className="container">
      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="Search cocktails..."
          value={query}
          onChange={handleSearch}
        />
      </div>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      <ul className="cocktails">
        {cocktails.map((cocktail) => (
          <li key={cocktail.id} className="cocktail-item">
            <img src={cocktail.image} alt={cocktail.name} className="cocktail-image" />
            <div className="cocktail-details">
              <h3 className="cocktail-name">{cocktail.name}</h3>
              <p className="cocktail-category">{cocktail.category}</p>
            </div>
            <Link to={`/details/${cocktail.id}`}>
              <button className="details-button">Details</button>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Index;
