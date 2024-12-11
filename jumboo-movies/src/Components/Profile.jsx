import React, { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { jwtDecode } from 'jwt-decode';
import '../styles/Profile.css';

const Profile = () => {
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const accessToken = Cookies.get('accessToken');
        if (!accessToken) {
          throw new Error('No access token found. Please log in.');
        }

        const decodedToken = jwtDecode(accessToken);
        const userId = decodedToken.id;
        if (!userId) {
          throw new Error('Invalid token. User ID not found.');
        }

        const response = await fetch(
          `http://localhost:8080/jumboo_movies/users/profile/${userId}`,
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        if (!response.ok) {
          if (response.status === 401) {
            Cookies.remove('accessToken');
            throw new Error('Session expired or unauthorized. Please log in again.');
          } else {
            throw new Error('Failed to fetch user data');
          }
        }

        const data = await response.json();
        setUserData(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching user data:', error.message);
        setError(error.message);
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  return (
    <div className="profile-container">
      <h1 className="profile-header">Profile</h1>
      {loading ? (
        <p className="loading">Loading user data...</p>
      ) : (
        <>
          {error && <p className="profile-error">{error}</p>}
          {userData && (
            <div className="profile-details">
              <div className="profile-image-container">
                <img
                  src={`http://localhost:8080/${userData.avatar}`} // Display avatar
                  alt={`${userData.name}'s avatar`}
                  className="profile-avatar"
                />
              </div>
              <p>
                <strong>Name:</strong> {userData.name}
              </p>
              <p>
                <strong>Surname:</strong> {userData.surname}
              </p>
              {/* Add other user data fields as needed */}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Profile;