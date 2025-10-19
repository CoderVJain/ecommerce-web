import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ children, role }) => {
  const user = useSelector((state) => state.auth); 
  const userRole = user?.role;

  if (!user || userRole !== role) {
    
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
