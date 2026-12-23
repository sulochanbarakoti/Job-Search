import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../context/userContext";

const RequireAuth = ({ children, adminOnly = false }) => {
  const { userData, isAdmin } = useContext(UserContext);

  if (!userData || (adminOnly && !isAdmin)) {
    return <Navigate to={userData ? "/" : "/login"} replace />;
  }

  return children;
};

export default RequireAuth;
