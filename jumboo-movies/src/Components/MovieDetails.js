import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; // Combined import
import { jwtDecode } from 'jwt-decode'; // Correct named import

const StarRating = ({ rating }) => {
    const maxStars = 10; // Maximum number of stars
    const fullStars = Math.floor(rating); // Number of fully filled stars
    const fractionalPart = rating - fullStars; // Fractional part of the rating
    const percentage = fractionalPart * 100; // Percentage for partial fill

    return (
        <span style={{ display: 'inline-flex', alignItems: 'center' }}>
            {Array.from({ length: maxStars }, (_, index) => {
                if (index < fullStars) {
                    // Full star
                    return (
                        <span key={index} style={{ color: 'gold' }}>
                            ★
                        </span>
                    );
                } else if (index === fullStars && fractionalPart > 0) {
                    // Partially filled star
                    return (
                        <span
                            key={index}
                            style={{
                                position: 'relative',
                                display: 'inline-block',
                                width: '1em',
                                height: '1em',
                                overflow: 'hidden',
                                lineHeight: '1em',
                                color: 'gray',
                            }}
                        >
                            <span
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: `${percentage}%`,
                                    height: '100%',
                                    overflow: 'hidden',
                                    color: 'gold',
                                }}
                            >
                                ★
                            </span>
                            ★
                        </span>
                    );
                } else {
                    // Empty star
                    return (
                        <span key={index} style={{ color: 'gray' }}>
                            ★
                        </span>
                    );
                }
            })}
        </span>
    );
};

const StarRatingInput = ({ rating, setRating }) => {
    const maxStars = 10;

    return (
        <span style={{ display: 'inline-flex', alignItems: 'center' }}>
            {Array.from({ length: maxStars }, (_, index) => (
                <span
                    key={index}
                    onClick={() => setRating && setRating(index + 1)} // Allow clickable stars only for input
                    style={{
                        cursor: setRating ? 'pointer' : 'default',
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
    const [movie, setMovie] = useState(null); // State for movie details
    const [actors, setActors] = useState([]); // State for actors
    const [reviews, setReviews] = useState([]); // State for reviews
    const [error, setError] = useState(null); // Error state for movie
    const [actorError, setActorError] = useState(null); // Error state for actors
    const [reviewError, setReviewError] = useState(null); // Error state for reviews
    const [loading, setLoading] = useState(true); // Loading state for movie and actors
    const [actorLoading, setActorLoading] = useState(true); // Loading state for actors
    const [reviewLoading, setReviewLoading] = useState(true); // Loading state for reviews
    const [newReview, setNewReview] = useState(''); // Add this line
    const [newRating, setNewRating] = useState(0); // You'll likely also need this
    const [successMessage, setSuccessMessage] = useState(''); // For success messages

    useEffect(() => {
        const fetchMovieAndActorsAndReviews = async () => {
            try {
                setLoading(true);
                setActorLoading(true);
                setReviewLoading(true);

                // Fetch movie details
                const movieResponse = await fetch(`http://localhost:8080/jumboo_movies/movies/${id}`);
                if (!movieResponse.ok) {
                    throw new Error(`Failed to fetch movie: ${movieResponse.status}`);
                }
                const movieData = await movieResponse.json();
                setMovie(movieData);

                // Fetch actors
                const actorResponse = await fetch(`http://localhost:8080/jumboo_movies/movies/${id}/actors`);
                if (!actorResponse.ok) {
                    throw new Error(`Failed to fetch actors: ${actorResponse.status}`);
                }
                const actorData = await actorResponse.json();
                setActors(actorData);

                // Fetch reviews
                const reviewResponse = await fetch(`http://localhost:8080/jumboo_movies/reviews/movie/${id}`);
                if (!reviewResponse.ok) {
                    throw new Error(`Failed to fetch reviews: ${reviewResponse.status}`);
                }
                const reviewData = await reviewResponse.json();
                setReviews(reviewData);

                setLoading(false);
                setActorLoading(false);
                setReviewLoading(false);
            } catch (error) {
                setError(error.message);
                setActorError(error.message);
                setReviewError(error.message);
                setLoading(false);
                setActorLoading(false);
                setReviewLoading(false);
            }
        };

        fetchMovieAndActorsAndReviews();
    }, [id]);

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = document.cookie.split('; ').find(row => row.startsWith('accessToken='));
            if (!token) {
                alert('You must be logged in to submit a review.');
               // navigate('/login'); // Redirect to login page
                return;
            }

            const accessToken = token.split('=')[1];
            const decodedToken = jwtDecode(accessToken);

            if (!decodedToken.authorities.includes('READ')) {
                alert('You do not have permission to add reviews. Please verify your email or contact support.');
                return;
            }

            const user = { id: decodedToken.id, name: decodedToken.name };
            const response = await fetch('http://localhost:8080/jumboo_movies/reviews', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${accessToken}`,
                },
                body: JSON.stringify({
                    reviewText: newReview,
                    rating: newRating,
                    user,
                    movie: { id },
                }),
                credentials: 'include',
            });

            if (!response.ok) {
                throw new Error('Failed to submit review.');
            }

            const addedReview = await response.json();
            setReviews((prevReviews) => [...prevReviews, addedReview]);
            setNewReview('');
            setNewRating(0);
            setSuccessMessage('Review submitted successfully!');
        } catch (error) {
            setError(error.message);
        }
    };

    if (loading || actorLoading || reviewLoading) { // Combined loading state
        return <p>Loading...</p>;
    }

    if (error || actorError || reviewError) { // Combined error state
        return <p>Error: {error || actorError || reviewError}</p>;
    }

    if (!movie) {
        return <p>Movie not found</p>;
    }

    return (
        <div>
            <h1>{movie.name}</h1>
            <img src={movie.poster} alt={movie.title} />
            <p>{movie.description}</p>
            <p>Year: {movie.year}</p>
            <p>Rating: {movie.rate}</p>
            <p>Director: {movie.director.name}</p>
            <p>Genres: {movie.genres.join(', ')}</p>

            <h2>Cast</h2>
            <ul>
                {actors.map((actor) => (
                    <li key={actor.id}>{actor.name}</li>
                ))}
            </ul>

            <h2>Awards</h2>
            {movie.awards && movie.awards.length > 0 ? (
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
                        {movie.awards.map((award, index) => (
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

            <h2>Reviews</h2>
            <ul>
                {reviews.length > 0 ? (
                    reviews.map((review) => (
                        <li key={review.id}>
                            <p><strong>{review.user.name}</strong>: {review.reviewText}</p>
                            <p>
                                Rating: <StarRating rating={review.rating} />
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