import "./css/style.css";
import "./css/toastifyStyle.css";

import React from "react";
import { Slide, ToastContainer } from "react-toastify";
import { StoreProvider } from "./contexts/StoreContext";
import Router from "./router/router";

function App() {
  return (
    <StoreProvider>
      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        transition={Slide}
      />
      <Router />
    </StoreProvider>
  );
}

export default App;
