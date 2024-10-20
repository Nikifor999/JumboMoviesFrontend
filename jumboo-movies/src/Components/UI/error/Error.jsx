import React from 'react'
import { Link, useNavigate } from 'react-router-dom';

const Error = () => {
  return (
    <div>
      <h1>404 - Not Found</h1>
      <p>The page you are looking for doesn't exist.</p>
      <Link to="/posts">Go to Posts</Link>
    </div>
  );
}

export default Error