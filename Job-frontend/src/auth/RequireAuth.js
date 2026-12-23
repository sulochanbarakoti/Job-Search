import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../context/userContext";

const RequireAuth = ({ children, adminOnly = false }) => {
  const { userData, isAdmin, authLoading } = useContext(UserContext);

  if (authLoading) {
    return (
      <div className="jobs-state" role="status">
        Checking your session...
      </div>
    );
  }

  if (!userData || (adminOnly && !isAdmin)) {
    return <Navigate to={userData ? "/" : "/login"} replace />;
  }

  return children;
};

export default RequireAuth;
