import React, { useState, useEffect } from 'react';
import Card from '../Card/Card';
import './CardGrid.css';
import { fetchPaintings } from '../../api';

export default function CardGrid({ 
  currentPage, 
  itemsPerPage = 6,
  searchTerm = '',
  filters = {},
  onTotalCountChange 
}) {
  const [allPaintings, setAllPaintings] = useState([]);
  const [filteredPaintings, setFilteredPaintings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const loadPaintings = async () => {
      try {
        setLoading(true);
        const data = await fetchPaintings();
        console.log('Loaded paintings:', data); 
        setAllPaintings(data);
        setError(null);
      } catch (err) {
        setError('Failed to load paintings');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    loadPaintings();
  }, []);
  
  useEffect(() => {
    if (!allPaintings.length) return;
    let filtered = [...allPaintings];
    if (searchTerm) {
      filtered = filtered.filter(painting => 
        painting.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        painting.artist?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (filters.author && filters.author !== 'all') {
      filtered = filtered.filter(painting => painting.artist === filters.author);
    }
    if (filters.location && filters.location !== 'all') {
      filtered = filtered.filter(painting => painting.location === filters.location);
    }
    if (filters.yearFrom) {
      filtered = filtered.filter(painting => painting.year >= filters.yearFrom);
    }
    if (filters.yearTo) {
      filtered = filtered.filter(painting => painting.year <= filters.yearTo);
    }
    
    setFilteredPaintings(filtered);
    if (onTotalCountChange) {
      onTotalCountChange(filtered.length);
    }
  }, [allPaintings, searchTerm, filters, onTotalCountChange]);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPaintings = filteredPaintings.slice(startIndex, endIndex);
  
  if (loading) {
    return (
      <div className="container">
        Loading paintings...
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="container">
        {error}
      </div>
    );
  }
  
  return (
    <div className="cards-container">
      <div className="container">
      <div className="gallery">
        {currentPaintings.length > 0 ? (
          currentPaintings.map((card, index) => (
            <Card
              key={card.id || index}
              image={card.imageUrl}
              artist={card.artist}
              location={card.location}
              title={card.title}
              year={card.year}
            />
          ))
        ) : (
          <div>No paintings found</div>
        )}
      </div>
    </div>
    </div>
  );
}