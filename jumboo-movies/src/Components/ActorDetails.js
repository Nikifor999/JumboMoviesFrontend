import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const ActorDetails = () => {
    const { id } = useParams();
    const [actor, setActor] = useState(null);
    const [discography, setDiscography] = useState([]); // Discography data
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchActorDetails();
        fetchActorDiscography();
    }, [id]);


    const fetchActorDetails = async () => {
        try {
            const response = await fetch(`http://localhost:8080/jumboo_movies/actors/${id}`);
            if (!response.ok) {
                throw new Error('Failed to fetch actor details');
            }
            const data = await response.json();
            setActor(data);
        } catch (error) {
            console.error('Error fetching actor details:', error.message);
            setError(error.message);
        }
    };

    const fetchActorDiscography = async () => {
        try {
            const response = await fetch(`http://localhost:8080/jumboo_movies/actors/${id}/movies`);
            if (!response.ok) {
                throw new Error('Failed to fetch actor discography');
            }
            const data = await response.json();
            setDiscography(data); // Directly use the array response
        } catch (error) {
            console.error('Error fetching actor discography:', error.message);
            setError(error.message);
        }
    };

    if (error) {
        return <p>Error: {error}</p>;
    }

    if (!actor) {
        return <p>Loading...</p>;
    }

    return (
        <div>
            <h1>{actor.name}</h1>
            <p><strong>Birthday:</strong> {actor.birthday}</p>
            <p><strong>Biography:</strong> {actor.biography}</p>

            <h2>Discography</h2>
            {discography.length > 0 ? (
                <table style={{ borderCollapse: 'collapse', width: '100%' }}>
                    <thead>
                        <tr>
                            <th style={{ border: '1px solid black', padding: '8px' }}>Year</th>
                            <th style={{ border: '1px solid black', padding: '8px' }}>Movie</th>
                            <th style={{ border: '1px solid black', padding: '8px' }}>Character</th>
                        </tr>
                    </thead>
                    <tbody>
                        {discography.map((role, index) => (
                            <tr key={index}>
                                <td style={{ border: '1px solid black', padding: '8px' }}>{role.movie.year}</td>
                                <td style={{ border: '1px solid black', padding: '8px' }}>{role.movie.name}</td>
                                <td style={{ border: '1px solid black', padding: '8px' }}>{role.character}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p>No discography available.</p>
            )}

            <h2>Awards</h2>
            {actor.awards && actor.awards.length > 0 ? (
                <table style={{ borderCollapse: 'collapse', width: '100%' }}>
                    <thead>
                        <tr>
                            <th style={{ border: '1px solid black', padding: '8px' }}>Year</th>
                            <th style={{ border: '1px solid black', padding: '8px' }}>Name</th>
                            <th style={{ border: '1px solid black', padding: '8px' }}>Type</th>
                            <th style={{ border: '1px solid black', padding: '8px' }}>Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        {actor.awards.map((award, index) => (
                            <tr key={index}>
                                <td style={{ border: '1px solid black', padding: '8px' }}>{award.year}</td>
                                <td style={{ border: '1px solid black', padding: '8px' }}>{award.name}</td>
                                <td style={{ border: '1px solid black', padding: '8px' }}>{award.awardType}</td>
                                <td style={{ border: '1px solid black', padding: '8px' }}>{award.awardDescription}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p>No awards available.</p>
            )}
        </div>
    );
};

export default ActorDetails;
