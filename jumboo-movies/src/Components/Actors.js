import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom'; // Import Link for navigation
import '../styles/Actors.css';

const Actors = () => {
    const [actors, setActors] = useState([]);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        fetchActors();
    }, []);

    const fetchActors = async () => {
        console.log('Fetching actors...');
        try {
            const response = await fetch('http://localhost:8080/jumboo_movies/actors');
            if (!response.ok) {
                throw new Error('Failed to fetch actors');
            }
            const data = await response.json();
            setActors(data);
        } catch (error) {
            console.error('Error fetching actors:', error.message);
            setError(error.message);
        }
    };

    const filteredActors = actors.filter((actor) =>
        actor.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="actors-container">
            <h1>Actors</h1>
            <div className="search-container">
                <label htmlFor="search">Search by Name:</label>
                <input
                    id="search"
                    type="text"
                    placeholder="Enter actor's name"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {error && <p className="error-message">{error}</p>}
            <div className="actors-grid">
                {filteredActors.length === 0 ? (
                    <p>No actors found.</p>
                ) : (
                    filteredActors.map((actor) => (
                        <div key={actor.id} className="actor-card">
                            <Link to={`/actors/${actor.id}`}>
                                {/* Link ensures navigation to the ActorDetails page by ID */}
                                <img src={actor.photo} alt={actor.name} className="actor-photo" />
                                <h2 className="actor-name">{actor.name}</h2>
                                <p className="actor-bio">{actor.biography}</p>
                            </Link>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Actors;
