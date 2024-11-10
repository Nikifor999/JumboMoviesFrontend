import React, { useEffect, useState } from 'react';
import Cookies from 'js-cookie';

const Profile = () => {
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        // Retrieve the access token from cookies
        const accessToken = Cookies.get('accessToken');
        console.log("Access Token:", accessToken); // Check if token exists

        // Proceed only if the access token is present
        if (!accessToken) {
          setError("No access token found. Please log in.");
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
          throw new Error('Failed to fetch user data');
        }

        const data = await response.json();
        setUserData(data);
      } catch (error) {
        console.error('Error fetching user data:', error);
        setError('A network error occurred');
      }
    };

    fetchUserData();
  }, []);

  return (
    <div>
      <h1>Profile</h1>
      {error && <p>{error}</p>}
      {userData ? (
        <div>
          <p>Name: {userData.name}</p>
          <p>Email: {userData.email}</p>
          {/* Add other user data fields as needed */}
        </div>
      ) : (
        !error && <p>Loading user data...</p>
      )}
    </div>
  );
};

export default Profile;
