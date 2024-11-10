import axios from 'axios';

// Create an Axios instance
const api = axios.create({
  baseURL: 'http://localhost:8080', // your backend URL
  withCredentials: true, // Ensure cookies are sent with every request
});

// Function to handle refreshing the access token
async function refreshAccessToken() {
  try {
    const response = await axios.post('/auth/refresh', {}, { withCredentials: true });
    return response.data; // Assuming the backend sends the new access token here
  } catch (error) {
    console.error('Refresh token failed', error);
    throw error;
  }
}

// Axios request interceptor to handle token expiry
api.interceptors.response.use(
  (response) => response, // If the request is successful, return the response
  async (error) => {
    if (error.response && error.response.status === 401) {
      // Token has expired, try refreshing it
      try {
        const newTokens = await refreshAccessToken();
        
        // Update the access token cookie or wherever your token is stored
        document.cookie = `accessToken=${newTokens.accessToken}; path=/; HttpOnly`; // Assuming backend returns the new token
        // Retry the failed request with the new token
        const originalRequest = error.config;
        originalRequest.headers['Authorization'] = `Bearer ${newTokens.accessToken}`;
        
        return api(originalRequest); // Retry the original request
      } catch (refreshError) {
        console.error('Unable to refresh token', refreshError);
        // Redirect to login if the refresh failed
        window.location.href = '/login'; // Or redirect to your login page
      }
    }
    return Promise.reject(error); // If the error is not related to 401, reject it
  }
);

export default api;
