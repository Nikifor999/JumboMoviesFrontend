import React, { useEffect, useState } from 'react';
import Cookies from 'js-cookie';

const Profile = () => {
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        // Retrieve the access token from cookies
        const accessToken = Cookies.get('accessToken');
        console.log("Access Token:", accessToken); // Check if token exists

        // Proceed only if the access token is present
        if (!accessToken) {
          setError("No access token found. Please log in.");
          setLoading(false);
          return;
        }

        // Make the GET request to fetch user data
        const response = await fetch('http://localhost:8080/jumboo_movies/users', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          credentials: 'include', // Send cookies with the request
        });

        if (!response.ok) {
          // Check if the token is expired or invalid
          if (response.status === 401) {
            setError("Session expired or unauthorized. Please log in again.");
            Cookies.remove('accessToken'); // Remove expired token
          } else {
            setError('Failed to fetch user data');
          }
          setLoading(false);
          return;
        }

        const data = await response.json();
        setUserData(data);
      } catch (error) {
        console.error('Error fetching user data:', error);
        setError('A network error occurred');
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  return (
    <div>
      <h1>Profile</h1>
      {loading ? (
        <p>Loading user data...</p>
      ) : (
        <>
          {error && <p>{error}</p>}
          {userData && (
            <div>
              <p>Name: {userData.name}</p>
              <p>Email: {userData.email}</p>
              {/* Add other user data fields as needed */}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Profile;
