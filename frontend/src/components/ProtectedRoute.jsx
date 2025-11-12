import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    // If user is admin trying to access client route, allow it
    if (user.role === 'admin') {
      return children;
    }
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
