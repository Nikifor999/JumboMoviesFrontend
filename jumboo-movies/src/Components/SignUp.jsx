import React, { useState } from 'react';
import TurtleImage from './UI/TurtleImage/TurtleImage'
import '../styles/SignUp.css';

const SignUpPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [surname, setSurname] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSignUp = async (e) => {
        e.preventDefault();
        
        if (!username || !password || !name || !surname) {
            setError('All fields are required.');
            return;
        }
        
        const userData = {
            login: username,
            password: password,
            name: name,
            surname: surname,
        };

        setIsLoading(true);
        setError('');

        try {
            const response = await fetch('http://localhost:8080/jumboo_movies/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userData),
            });

            if (response.ok) {
                alert('User registered successfully');
                setUsername('');
                setPassword('');
                setName('');
                setSurname('');
            } else {
                const errorText = await response.text();
                setError(errorText);
            }
        } catch (error) {
            setError('An error occurred during registration. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="sign-up-container">
            {/* Turtle Image at the top */}
            <div className="turtle-image-container">
                <TurtleImage />
            </div>

            <h2>Create an Account</h2>
            <form onSubmit={handleSignUp}>
                <div className="form-group">
                    <label htmlFor="username">Username:</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="name">Name:</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="surname">Surname:</label>
                    <input
                        type="text"
                        id="surname"
                        value={surname}
                        onChange={(e) => setSurname(e.target.value)}
                        required
                    />
                </div>

                {error && <p className="error">{error}</p>}

                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Registering...' : 'Register'}
                </button>
            </form>
        </div>
    );
};

export default SignUpPage;
