import React, { useEffect, useState } from 'react';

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
        <div>
            <h1>Actors</h1>
            <div>
                <label>Search by Name:</label>
                <input
                    type="text"
                    placeholder="Enter actor's name"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div>
                {filteredActors.length === 0 ? (
                    <p>No actors found.</p>
                ) : (
                    filteredActors.map((actor) => (
                        <div key={actor.id}>
                            <img src={actor.photo} alt={actor.name} />
                            <h2>{actor.name}</h2>
                            <p>{actor.biography}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Actors;
