import React from 'react';
import '../styles/Navbar.css'; // Import the CSS file for styling

const Navbar = () => {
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
                <input type="text" placeholder="Search..." />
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
