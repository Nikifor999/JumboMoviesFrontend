// src/Components/Films.js
import React, { useEffect, useState } from 'react';

const Films = () => {
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchMovies();
    }, []);

    const fetchMovies = async () => {
        console.log('Fetching movies...');
        try {
            const response = await fetch('http://localhost:8080/jumboo_movies/movies');
            console.log('Response:', response);
            if (!response.ok) {
                throw new Error('Failed to fetch movies');
            }
            const data = await response.json();
            console.log('Movies data:', data);
            setMovies(data);
        } catch (error) {
            console.error('Error fetching movies:', error.message);
            setError(error.message);
        }
    };

    return (
        <div>
            <h1>Movies</h1>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div>
                {movies.length === 0 ? (
                    <p>No movies available.</p>
                ) : (
                    movies.map((movie) => (
                        <div key={movie.id}> {/* Ensure movie.id is unique */}
                            <h2>{movie.title}</h2>
                            <p>{movie.description}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Films;
