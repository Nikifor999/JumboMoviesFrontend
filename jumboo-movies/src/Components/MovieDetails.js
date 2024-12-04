import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const StarRatingInput = ({ rating, setRating }) => {
    const maxStars = 10;

    return (
        <span style={{ display: 'inline-flex', alignItems: 'center' }}>
            {Array.from({ length: maxStars }, (_, index) => (
                <span
                    key={index}
                    onClick={() => setRating(index + 1)}
                    style={{
                        cursor: 'pointer',
                        color: index < rating ? 'gold' : 'gray',
                    }}
                >
                    ★
                </span>
            ))}
        </span>
    );
};

const MovieDetails = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [actors, setActors] = useState([]);
    const [reviews, setReviews] = useState([]);
    const [newReview, setNewReview] = useState('');
    const [newRating, setNewRating] = useState(0);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMovieAndActorsAndReviews = async () => {
            try {
                setLoading(true);

                const movieResponse = await fetch(`http://localhost:8080/jumboo_movies/movies/${id}`);
                if (!movieResponse.ok) throw new Error('Failed to fetch movie');

                const movieData = await movieResponse.json();
                setMovie(movieData);

                const actorResponse = await fetch(`http://localhost:8080/jumboo_movies/movies/${id}/actors`);
                if (!actorResponse.ok) throw new Error('Failed to fetch actors');

                const actorData = await actorResponse.json();
                setActors(actorData);

                const reviewResponse = await fetch(`http://localhost:8080/jumboo_movies/reviews/movie/${id}`);
                if (!reviewResponse.ok) throw new Error('Failed to fetch reviews');

                const reviewData = await reviewResponse.json();
                setReviews(reviewData);

                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchMovieAndActorsAndReviews();
    }, [id]);

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = document.cookie.split('; ').find(row => row.startsWith('accessToken='));
            if (!token) {
                setError('No authentication token found. Please log in.');
                return;
            }
    
            const accessToken = token.split('=')[1]; // Get the value of the token
            console.log("Access Token:", accessToken); // Log token for debugging
    
            // Decode the token to get user details
            const decodedToken = jwtDecode(accessToken);
            console.log("Decoded Token:", decodedToken); // Log decoded token for debugging
    
            const user = {
                id: decodedToken.id,  // User ID from the token
                name: decodedToken.name,  // User name from the token
                favourites: decodedToken.favourites || []  // Favourites, if available
            };
    
            const response = await fetch('http://localhost:8080/jumboo_movies/reviews', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${accessToken}`,
                },
                body: JSON.stringify({
                    reviewText: newReview,
                    rating: newRating,
                    user,  // Include user information
                    movie: {
                        id: id, // Include movie details (e.g., movie id)
                    },
                }),
                credentials: 'include',
            });
    
            if (!response.ok) {
                console.error("Failed to submit review", response.status, response.statusText);
                throw new Error('Failed to submit review');
            }
    
            const addedReview = await response.json();
            setReviews((prevReviews) => [...prevReviews, addedReview]);
            setNewReview('');
            setNewRating(0);
            setSuccessMessage('Review submitted successfully!');
        } catch (err) {
            console.error(err);
            setError('Failed to submit review. Please try again.');
        }
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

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

            <h2>Reviews</h2>
            <ul>
                {reviews.length > 0 ? (
                    reviews.map((review) => (
                        <li key={review.id}>
                            <p><strong>{review.user.name}</strong>: {review.reviewText}</p>
                            <p>
                                Rating: <StarRatingInput rating={review.rating} setRating={() => {}} />
                            </p>
                        </li>
                    ))
                ) : (
                    <p>No reviews available for this movie.</p>
                )}
            </ul>

            <h2>Add a Review</h2>
            <form onSubmit={handleReviewSubmit}>
                <textarea
                    value={newReview}
                    onChange={(e) => setNewReview(e.target.value)}
                    placeholder="Write your review..."
                    required
                ></textarea>
                <div>
                    <label>Rating:</label>
                    <StarRatingInput rating={newRating} setRating={setNewRating} />
                </div>
                <button type="submit">Submit Review</button>
            </form>
            {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
};

export default MovieDetails;
