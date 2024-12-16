import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Films.css';

const Films = () => {
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [selectedGenres, setSelectedGenres] = useState([]);
    const [selectedRating, setSelectedRating] = useState('');
    const [isDropdownOpen, setDropdownOpen] = useState(false);

    const navigate = useNavigate(); // Add this line

    useEffect(() => {
        fetchMovies();
    }, []);

    const fetchMovies = async () => {
        try {
            const response = await fetch('http://localhost:8080/jumboo_movies/movies');
            if (!response.ok) {
                console.log(response)
                throw new Error('Failed to fetch movies')
            };
            const data = await response.json();
            setMovies(data);
        } catch (error) {
            setError(error.message);
        }
    };

    const handleGenreChange = (genre) => {
        setSelectedGenres((prevGenres) =>
            prevGenres.includes(genre)
                ? prevGenres.filter((g) => g !== genre)
                : [...prevGenres, genre]
        );
    };

    const toggleDropdown = () => setDropdownOpen(!isDropdownOpen);
    const clearGenres = () => setSelectedGenres([]);

    const handleMovieClick = (id) => {
        navigate(`/movies/${id}`); // Navigate to the movie details page
    };

    const filteredMovies = movies.filter((movie) => {
        const genreMatch = selectedGenres.length === 0 || selectedGenres.some((genre) => movie.genres.includes(genre));
        const ratingMatch = selectedRating === '' || parseFloat(movie.rate) >= parseFloat(selectedRating);
        return genreMatch && ratingMatch;
    });

    const genres = [
        { value: "Action", label: "Action" },
        { value: "Adventure", label: "Adventure" },
        { value: "Animation", label: "Animation" },
        { value: "Anime", label: "Anime" },
        { value: "Biography", label: "Biography" },
        { value: "Comedy", label: "Comedy" },
        { value: "Crime", label: "Crime" },
        { value: "Documentary", label: "Documentary" },
        { value: "Drama", label: "Drama" },
        { value: "Entertainment", label: "Entertainment" },
        { value: "Faith & Spirituality", label: "Faith & Spirituality" },
        { value: "Fantasy", label: "Fantasy" },
        { value: "GAME_SHOW", label: "Game Show" },
        { value: "LGBTQ", label: "LGBTQ+" },
        { value: "HEALTH_AND_WELLNESS", label: "Health & Wellness" },
        { value: "History", label: "History" },
        { value: "Holiday", label: "Holiday" },
        { value: "Horror", label: "Horror" },
        { value: "House & Garden", label: "House & Garden" },
        { value: "Kids & Family", label: "Kids & Family" },
        { value: "Music", label: "Music" },
        { value: "Romance", label: "Romance" },
        { value: "Mystery", label: "Mystery" },
        { value: "Musical", label: "Musical" },
    ];

    return (
        <div className="films-container">
            <h1 className="films-header">Discover Movies</h1>
            <div className="filter-container">
                <div className="genre-filter">
                    <button className="dropdown-btn" onClick={toggleDropdown}>
                        {selectedGenres.length > 0 ? `Selected ${selectedGenres.length}` : 'Select Genres'}
                    </button>
                    {isDropdownOpen && (
                        <div className="dropdown-menu">
                            {genres.map((genre) => (
                                <label key={genre.value} className="genre-option">
                                    <input
                                        type="checkbox"
                                        value={genre.value}  // "ACTION", "DRAMA", etc.
                                        checked={selectedGenres.includes(genre.value)}  // Check if the genre is selected
                                        onChange={() => handleGenreChange(genre.value)}
                                    />
                                    {genre.label}  {/* "Action", "Drama", etc. */}
                                </label>
                            ))}
                            <button className="clear-btn" onClick={clearGenres}>Clear Selections</button>
                        </div>
                    )}
                </div>
                <div className="rating-filter">
                    <label>
                        Minimum Rating:
                        <input
                            type="number"
                            min="0"
                            max="10"
                            step="0.1"
                            value={selectedRating}
                            onChange={(e) => setSelectedRating(e.target.value)}
                            className="rating-input"
                        />
                    </label>
                </div>
            </div>

            {error && <p className="error-message">{error}</p>}
            <div className="movies-grid">
                {filteredMovies.length === 0 ? (
                    <p className="no-movies-message">No movies available.</p>
                ) : (
                    filteredMovies.map((movie) => (
                        <div
                            key={movie.id}
                            className="movie-card"
                            onClick={() => handleMovieClick(movie.id)} // Add this line
                            style={{ cursor: 'pointer' }} // Add pointer cursor for clarity
                        >
                            <img src={`${movie.poster}`} alt={movie.title} className="movie-poster" />
                            <div className="movie-info">
                                <h2 className="movie-title">{movie.name}</h2>
                                <p className="movie-details">{movie.year} | {movie.rate}</p>
                                <p className="movie-description">{movie.description}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Films;
