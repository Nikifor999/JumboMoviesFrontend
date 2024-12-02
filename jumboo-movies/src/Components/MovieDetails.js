import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';


const MovieDetails = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);// hello world
    const [actors, setActors] = useState([]); // State for actors
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true); // loading state for movie and actors
    const [actorError, setActorError] = useState(null); // error state for actors
    const [actorLoading, setActorLoading] = useState(true); // loading state for actors


    useEffect(() => {
        const fetchMovieAndActors = async () => {
            try {
                setLoading(true);
                setActorLoading(true); // set loading state to true
                const movieResponse = await fetch(`http://localhost:8080/jumboo_movies/movies/${id}`);
                if (!movieResponse.ok) {
                    throw new Error(`Failed to fetch movie: ${movieResponse.status}`);
                }
                const movieData = await movieResponse.json();
                setMovie(movieData);

                const actorResponse = await fetch(`http://localhost:8080/jumboo_movies/movies/${id}/actors`);
                if (!actorResponse.ok) {
                    throw new Error(`Failed to fetch actors: ${actorResponse.status}`);
                }
                const actorData = await actorResponse.json();
                setActors(actorData);
                setActorLoading(false); // set loading state to false
                setLoading(false); // set loading state to false
            } catch (error) {
                setError(error.message);
                setActorError(error.message); // Set actor error state
                setLoading(false); // set loading state to false
                setActorLoading(false); // set loading state to false
            }
        };

        fetchMovieAndActors();
    }, [id]);


    if (loading || actorLoading) { //Combined Loading State
        return <p>Loading...</p>;
    }

    if (error || actorError) { //Combined error state
        return <p>Error: {error || actorError}</p>;
    }

    if (!movie || error) {
        return <p>Movie not found</p>;
    }

    return (
        <div>
            <h1>{movie.name}</h1>
            <img src={movie.poster} alt={movie.title} />
            <p>{movie.description}</p>
            <p>Year: {movie.year}</p>
            <p>Rating: {movie.rate}</p>
            <p>Genres: {movie.genres.join(', ')}</p>

            <h2>Cast</h2>
            <ul>
                {actors.map((actor) => (
                    <li key={actor.id}>{actor.name}</li>
                ))}
            </ul>
        </div>
    );
};

export default MovieDetails;
