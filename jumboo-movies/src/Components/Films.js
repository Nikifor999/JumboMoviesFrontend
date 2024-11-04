import React, { useEffect, useState } from 'react';

const Films = () => {
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [selectedGenres, setSelectedGenres] = useState([]);
    const [selectedRating, setSelectedRating] = useState('');
    const [isDropdownOpen, setDropdownOpen] = useState(false); // State for dropdown visibility

    useEffect(() => {
        fetchMovies();
    }, []);

    const fetchMovies = async () => {
        console.log('Fetching movies...');
        try {
            const response = await fetch('http://localhost:8080/jumboo_movies/movies');
            if (!response.ok) {
                throw new Error('Failed to fetch movies');
            }
            const data = await response.json();
            setMovies(data);
        } catch (error) {
            console.error('Error fetching movies:', error.message);
            setError(error.message);
        }
    };

    const handleGenreChange = (genre) => {
        setSelectedGenres((prevGenres) =>
            prevGenres.includes(genre)
                ? prevGenres.filter((g) => g !== genre) // Remove genre if already selected
                : [...prevGenres, genre] // Add genre if not selected
        );
    };

    const toggleDropdown = () => {
        setDropdownOpen(!isDropdownOpen);
    };

    const clearGenres = () => setSelectedGenres([]);

    const filteredMovies = movies.filter((movie) => {
        const genreMatch =
            selectedGenres.length === 0 || selectedGenres.some((genre) => movie.genres.includes(genre));
        const ratingMatch = selectedRating === '' || parseFloat(movie.rate) >= parseFloat(selectedRating);
        return genreMatch && ratingMatch;
    });

    // Define genres in the exact format from the enum
    const genres = [
        { value: "ACTION", label: "Action" },
        { value: "ADVENTURE", label: "Adventure" },
        { value: "ANIMATION", label: "Animation" },
        { value: "ANIME", label: "Anime" },
        { value: "BIOGRAPHY", label: "Biography" },
        { value: "COMEDY", label: "Comedy" },
        { value: "CRIME", label: "Crime" },
        { value: "DOCUMENTARY", label: "Documentary" },
        { value: "DRAMA", label: "Drama" },
        { value: "ENTERTAINMENT", label: "Entertainment" },
        { value: "FAITH_AND_SPIRITUALITY", label: "Faith & Spirituality" },
        { value: "FANTASY", label: "Fantasy" },
        { value: "GAME_SHOW", label: "Game Show" },
        { value: "LGBTQ", label: "LGBTQ+" },
        { value: "HEALTH_AND_WELLNESS", label: "Health & Wellness" },
        { value: "HISTORY", label: "History" },
        { value: "HOLIDAY", label: "Holiday" },
        { value: "HORROR", label: "Horror" },
        { value: "HOUSE_AND_GARDEN", label: "House & Garden" },
        { value: "KIDS_AND_FAMILY", label: "Kids & Family" },
        { value: "MUSIC", label: "Music" },
        { value: "MUSICAL", label: "Musical" },
    ];

    return (
        <div>
            <h1>Movies</h1>
            <div>
                <label>Genres:</label>
                <button onClick={toggleDropdown}>
                    {selectedGenres.length > 0 ? `Selected ${selectedGenres.length}` : 'Select Genres'}
                </button>
                {isDropdownOpen && (
                    <div style={{ border: '1px solid #ccc', padding: '10px', position: 'absolute', background: 'white' }}>
                        {genres.map((genre) => (
                            <label key={genre.value}>
                                <input
                                    type="checkbox"
                                    value={genre.value}
                                    checked={selectedGenres.includes(genre.value)}
                                    onChange={() => handleGenreChange(genre.value)}
                                />
                                {genre.label}
                            </label>
                        ))}
                        <br />
                        <button onClick={clearGenres}>Clear Selections</button>
                    </div>
                )}
                <label>
                    Minimum Rating:
                    <input
                        type="number"
                        min="0"
                        max="10"
                        step="0.1"
                        value={selectedRating}
                        onChange={(e) => setSelectedRating(e.target.value)}
                    />
                </label>
            </div>

            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div>
                {filteredMovies.length === 0 ? (
                    <p>No movies available.</p>
                ) : (
                    filteredMovies.map((movie) => (
                        <div key={movie.id}>
                            <img src={movie.poster} alt={movie.name} />
                            <h2>{movie.title}</h2>
                            <p>
                                {movie.year} | {movie.rate}
                            </p>
                            <p>{movie.description}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Films;
