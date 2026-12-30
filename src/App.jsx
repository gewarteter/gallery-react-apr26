import React, { useState, useEffect } from 'react';
import './App.css';
import './global.css';
import Header from './components/Header/Header'
import Navbar from './components/Navbar/Navbar';
import Filter from './components/Filter/Filter';
import Pagination from './components/Pagination/Pagination';
import CardGrid from './components/CardGrid/CardGrid';
import { fetchPaintings } from './api';

export default function App(){
    const [isDarkMode, setIsDarkMode] = useState(true);
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPaintingsCount, setTotalPaintingsCount] = useState(0);
    const [filters, setFilters] = useState({});
    const [allPaintings, setAllPaintings] = useState([]);
    const ITEMS_PER_PAGE = 6;

    const handleApplyFilters = (appliedFilters) => {
        setFilters(appliedFilters);
        setIsFilterOpen(false);
        setCurrentPage(1);
    };

    const handleSearch = (value) => {
        setSearchTerm(value);
        setCurrentPage(1);
    };

    const handleFilterClick = () => {
        setIsFilterOpen(true);
    };

    const handleCloseFilter = () => {
        setIsFilterOpen(false);
    };

    const toggleTheme = () => {
        const newTheme = !isDarkMode;
        setIsDarkMode(newTheme);
        if (newTheme) {
        document.documentElement.setAttribute('data-theme', 'dark');
        } else {
        document.documentElement.setAttribute('data-theme', 'light');
        }
    };

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', 'dark');
    }, []);

    useEffect(() => {
  const loadData = async () => {
    const data = await fetchPaintings();
    setAllPaintings(data);
  };
  loadData();
}, []);

    const handleTotalCountChange = (count) => {
        setTotalPaintingsCount(count);
    };
  
    const totalPages = Math.ceil(totalPaintingsCount / ITEMS_PER_PAGE);

    return(
        <div>
            <Header toggleTheme={toggleTheme} isDarkMode={isDarkMode}/>
            <Navbar 
                searchValue={searchTerm}
                onSearch={handleSearch}
                onFilterClick={handleFilterClick}
                isFilterActive={isFilterOpen}
            />
            <Filter 
                isOpen={isFilterOpen}
                onClose={handleCloseFilter}
                onApply={handleApplyFilters}
                paintings={allPaintings}
            />
            <CardGrid
                currentPage={currentPage}
                itemsPerPage={ITEMS_PER_PAGE}
                searchTerm={searchTerm}
                filters={filters}
                onTotalCountChange={handleTotalCountChange}
            />
            {totalPages > 1 && (
                <Pagination 
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            )}
        </div>
    )
}