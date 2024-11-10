// src/Components/Directors.js
import React, { useEffect, useState } from 'react';
import '../styles/Directors.css';

const Directors = () => {
    const [directors, setDirectors] = useState([]);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        fetchDirectors();
    }, []);

    const fetchDirectors = async () => {
        console.log('Fetching directors...');
        try {
            const response = await fetch('http://localhost:8080/jumboo_movies/directors');
            if (!response.ok) {
                throw new Error('Failed to fetch directors');
            }
            const data = await response.json();
            setDirectors(data);
        } catch (error) {
            console.error('Error fetching directors:', error.message);
            setError(error.message);
        }
    };

    const filteredDirectors = directors.filter((director) =>
        director.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="directors-container">
            <h1>Directors</h1>
            <div className="search-container">
                <label>Search by Name:</label>
                <input
                    type="text"
                    placeholder="Enter director's name"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {error && <p className="error-message">{error}</p>}
            <div className="directors-grid">
                {filteredDirectors.length === 0 ? (
                    <p>No directors found.</p>
                ) : (
                    filteredDirectors.map((director, index) => (
                        <div key={index} className="director-card">
                            <h2 className="director-name">{director.name}</h2>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Directors;
