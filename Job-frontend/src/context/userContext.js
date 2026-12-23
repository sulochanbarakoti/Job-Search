import { createContext, useEffect, useState } from "react";
import api from "../utils/api";

const UserContext = createContext();

const UserProvider = ({ children }) => {
  const [userData, setUserData] = useState("");
  const [myToken, setMyToken] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    api
      .get("/check-auth")
      .then(({ data }) => {
        if (!isMounted) return;
        setUserData(data.user.username);
        setIsAdmin(Boolean(data.user.admin));
      })
      .catch((error) => {
        if (!isMounted) return;
        setUserData("");
        setMyToken("");
        setIsAdmin(false);
        if (error.response?.status !== 401) {
          console.error("Unable to restore the login session.", error);
        }
      })
      .finally(() => {
        if (isMounted) setAuthLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <UserContext.Provider
      value={{
        userData,
        setUserData,
        setMyToken,
        myToken,
        isAdmin,
        setIsAdmin,
        authLoading,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export { UserContext, UserProvider };
