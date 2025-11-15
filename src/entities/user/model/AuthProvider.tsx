"use client"
import { useCheckLogin, useLoginUser, User } from "@/shared/api/generated";
import {createContext, JSX, useEffect} from "react";

interface IAuthContext {
  user: User | undefined;
  refetch : () => void;
}

export const AuthContext = createContext<IAuthContext>({
  user: undefined,
  refetch : () => {},

});

export const AuthProvider = ({children}: { children: JSX.Element }) => {
  let token: null | string = null
  if (typeof window !== "undefined") {
    token = localStorage.getItem("wrap-token") || null;
  }
  // const login = useLoginUser()
  const login = async (hash : string) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/login?${hash}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.text();
      
      if (typeof window !== "undefined" && data) {
        localStorage.setItem("wrap-token", data);
        window.location.reload();
      }
    } catch (error) {
      console.error("Login error:", error);
    }
  }
  useEffect(() => {
    if (!token) {
      const hashValue = window.location.hash;

      const valueAfterHash = hashValue.startsWith('#') ? hashValue.slice("#".length) : hashValue;
      // console.log(hashValue);
      // login.mutate({params: {tgWebAppData: valueAfterHash}}) 
      login(valueAfterHash);    
    }
  }, [token]);

  const {data, refetch, isError} = useCheckLogin();
  useEffect(() => {
    if (isError) {
      localStorage.removeItem("wrap-token");
      window.location.reload();
    }
  }, [isError]);
  return <AuthContext.Provider value={{user: data, refetch}}>{children}</AuthContext.Provider>;
};
