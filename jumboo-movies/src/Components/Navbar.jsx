import React, { useState } from 'react';
import '../styles/Navbar.css';

const Navbar = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState({ actors: [], movies: [], directors: [] });
    const [showDropdown, setShowDropdown] = useState(false);

    // Function to handle search input changes
    const handleSearchChange = async (e) => {
        const query = e.target.value;
        setSearchQuery(query);

        if (query.length > 1) {
            try {
                const response = await fetch(`http://localhost:8080/jumboo_movies/search?name=${query}`);
                const results = await response.json();

                if (response.ok) {
                    setSearchResults({
                        actors: results.actors || [],
                        movies: results.movies || [],
                        directors: results.directors || []
                    });
                    setShowDropdown(true);
                } else {
                    setSearchResults({ actors: [], movies: [], directors: [] });
                    setShowDropdown(false);
                }
            } catch (error) {
                console.error("Error fetching search results:", error);
                setShowDropdown(false);
            }
        } else {
            setSearchResults({ actors: [], movies: [], directors: [] });
            setShowDropdown(false);
        }
    };

    // Function to clear search input and results
    const clearSearch = () => {
        setSearchQuery('');
        setSearchResults({ actors: [], movies: [], directors: [] });
        setShowDropdown(false);
    };

    return (
        <nav className="navbar">
            <div className="navbar-title">Jumboo Movies</div>
            <div className="navbar-links">
                <a href="/">Home</a>
                <a href="/films">Films</a>
                <a href="/actors">Actors</a>
                <a href="/directors">Directors</a>
                <a href="/reviews">Reviews</a>
            </div>
            <div className="navbar-search">
                <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    onBlur={() => setTimeout(() => setShowDropdown(false), 200)} // Hide dropdown on blur with delay
                    onFocus={() => searchQuery && setShowDropdown(true)}
                />
                {/* Search Dropdown */}
                {showDropdown && (
                    <div className="search-dropdown">
                        {searchResults.actors.length > 0 && (
                            <div>
                                <h4>Actors</h4>
                                {searchResults.actors.map((actor, index) => (
                                    <div key={`actor-${index}`} className="search-result-item" onClick={clearSearch}>
                                        {actor.name}
                                    </div>
                                ))}
                            </div>
                        )}
                        {searchResults.movies.length > 0 && (
                            <div>
                                <h4>Movies</h4>
                                {searchResults.movies.map((movie, index) => (
                                    <div key={`movie-${index}`} className="search-result-item" onClick={clearSearch}>
                                        {movie.name}
                                    </div>
                                ))}
                            </div>
                        )}
                        {searchResults.directors.length > 0 && (
                            <div>
                                <h4>Directors</h4>
                                {searchResults.directors.map((director, index) => (
                                    <div key={`director-${index}`} className="search-result-item" onClick={clearSearch}>
                                        {director.name}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
            <div className="navbar-profile">
                <a href="/profile">
                    <img
                        src="https://via.placeholder.com/40" // Replace with your profile image URL
                        alt="Profile"
                        className="profile-image"
                    />
                </a>
            </div>
        </nav>
    );
}

export default Navbar;
