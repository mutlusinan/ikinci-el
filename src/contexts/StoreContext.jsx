import { createContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const StoreContext = createContext();

const StoreProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [contextProductId, setContextProductId] = useState(null);
  const [boughtProductId, setBoughtProductId] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setAuthReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <StoreContext.Provider
      value={{
        user,
        authReady,
        contextProductId,
        setContextProductId,
        boughtProductId,
        setBoughtProductId,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};
export { StoreContext, StoreProvider };
