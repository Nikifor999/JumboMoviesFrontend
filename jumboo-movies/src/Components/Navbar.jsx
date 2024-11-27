import React, { useState, useEffect } from 'react';
import '../styles/Navbar.css';
import localization from './localization/localization';

const Navbar = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState({ actors: [], movies: [], directors: [] });
    const [showDropdown, setShowDropdown] = useState(false);
    const [language, setLanguage] = useState('en'); // State to store selected language
    const [showLanguageDropdown, setShowLanguageDropdown] = useState(false); // Toggle language dropdown

    // Load saved language on component mount
    useEffect(() => {
        const savedLanguage = localStorage.getItem("language") || "en";
        setLanguage(savedLanguage);
    }, []);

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

    // Function to handle language selection
    const handleLanguageSelect = (lang) => {
        setLanguage(lang);
        localStorage.setItem("language", lang); // Save language to localStorage
        setShowLanguageDropdown(false);
    };

    // Retrieve texts based on selected language
    const texts = localization[language];

    return (
        <nav className="navbar">
            <div className="navbar-title">Jumboo Movies</div>
            <div className="navbar-links">
                <a href="/">{texts.home}</a>
                <a href="/films">{texts.films}</a>
                <a href="/actors">{texts.actors}</a>
                <a href="/directors">{texts.directors}</a>
                <a href="/reviews">{texts.reviews}</a>
            </div>
            <div className="navbar-search">
                <input
                    type="text"
                    placeholder={texts.searchPlaceholder}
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
                                <h4>{texts.actorsTitle}</h4>
                                {searchResults.actors.map((actor, index) => (
                                    <div key={`actor-${index}`} className="search-result-item" onClick={clearSearch}>
                                        {actor.name}
                                    </div>
                                ))}
                            </div>
                        )}
                        {searchResults.movies.length > 0 && (
                            <div>
                                <h4>{texts.moviesTitle}</h4>
                                {searchResults.movies.map((movie, index) => (
                                    <div key={`movie-${index}`} className="search-result-item" onClick={clearSearch}>
                                        {movie.name}
                                    </div>
                                ))}
                            </div>
                        )}
                        {searchResults.directors.length > 0 && (
                            <div>
                                <h4>{texts.directorsTitle}</h4>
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
            <div className="navbar-language">
                <button
                    className="language-button"
                    onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
                >
                    {language.toUpperCase()} ▼
                </button>
                {showLanguageDropdown && (
                    <div className="language-dropdown">
                        {['en', 'ru', 'fr', 'it'].map((lang) => (
                            <div
                                key={lang}
                                className="language-option"
                                onClick={() => handleLanguageSelect(lang)}
                            >
                                {lang.toUpperCase()}
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <div className="navbar-profile">
                <a href="/profile">
                    <img
                        src="https://via.placeholder.com/40" // Замените URL на реальную ссылку изображения профиля
                        alt="Profile"
                        className="profile-image"
                    />
                </a>
            </div>
        </nav>
    );
}

export default Navbar;
