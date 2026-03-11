
import { createContext, useEffect, useState } from 'react'
// import { jwtDecode } from 'zod';
import { jwtDecode } from "jwt-decode"
export const AuthContext = createContext();

export default function AuthContextProvider({ children }) {
  const [userLogin, setuserLogin] = useState(null)
  const [userId, setuserId] = useState(null)

  useEffect(() => {
    if (localStorage.getItem("userToken")) {
      setuserLogin(localStorage.getItem("userToken"))
    }
  }, []);

  useEffect(() => {
    if (localStorage.getItem("userToken")) {
      const { user } = jwtDecode(localStorage.getItem("userToken"))
      setuserId(user)
    }
  }, [userLogin]
  );


  return (
    <AuthContext.Provider value={{ userLogin, setuserLogin, userId }}>
      {children}
    </AuthContext.Provider>
  );
}
