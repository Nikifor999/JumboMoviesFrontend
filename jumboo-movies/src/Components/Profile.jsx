import React, { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { jwtDecode } from 'jwt-decode';
import '../styles/Profile.css';

const Profile = () => {
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ name: '', surname: '', avatar: null });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const accessToken = Cookies.get('accessToken');
        if (!accessToken) throw new Error('No access token found. Please log in.');

        const decodedToken = jwtDecode(accessToken);
        const userId = decodedToken.id;
        if (!userId) throw new Error('Invalid token. User ID not found.');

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
        setFormData({ name: data.name, surname: data.surname, avatar: null });
      } catch (error) {
        console.error('Error fetching user data:', error.message);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData((prevData) => ({ ...prevData, avatar: e.target.files[0] }));
  };

  const handleSave = async () => {
    try {
        const accessToken = Cookies.get('accessToken');
        if (!accessToken) throw new Error('No access token found. Please log in.');

        const formDataToSend = new FormData();
        formDataToSend.append('id', userData.id);
        formDataToSend.append('name', formData.name);
        formDataToSend.append('surname', formData.surname);
        if (formData.avatar) formDataToSend.append('avatar', formData.avatar);

        const response = await fetch('http://localhost:8080/jumboo_movies/users/edit', {
            method: 'PUT',
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
            body: formDataToSend,
        });

        if (!response.ok) {
            const errorResponse = await response.json();
            throw new Error(errorResponse.message || 'Failed to update profile');
        }

        const updatedData = await response.json();
        setUserData(updatedData);
        setEditMode(false);
        setError('');
    } catch (error) {
        console.error('Error updating profile:', error.message);
        setError(error.message);
    }
};

  return (
    <div className="profile-container">
      <h1 className="profile-header">Profile</h1>
      {loading ? (
        <p className="loading">Loading user data...</p>
      ) : (
        <>
          {error && <p className="profile-error">{error}</p>}
          {userData && !editMode && (
            <div className="profile-details">
              <div className="profile-image-container">
                <img
                  src={`http://localhost:8080/${userData.avatar}`}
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
              <button onClick={() => setEditMode(true)} className="edit-button">
                Edit Profile
              </button>
            </div>
          )}
          {editMode && (
            <div className="profile-edit-form">
              <div>
                <label>
                  Name:
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </label>
              </div>
              <div>
                <label>
                  Surname:
                  <input
                    type="text"
                    name="surname"
                    value={formData.surname}
                    onChange={handleInputChange}
                  />
                </label>
              </div>
              <div>
                <label>
                  Avatar:
                  <input type="file" onChange={handleFileChange} />
                </label>
              </div>
              <button onClick={handleSave} className="save-button">
                Save
              </button>
              <button onClick={() => setEditMode(false)} className="cancel-button">
                Cancel
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Profile;
