import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { useState } from "react";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Home from "./pages/Home";
import Dashboard from "./pages/dashboard";

import "./style.css";

import Search from "./pages/search";
import RequireAuth from "./auth/RequireAuth";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/registration" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <RequireAuth adminOnly>
                <Dashboard />
              </RequireAuth>
            }
          />
          <Route path="/search" element={<Search />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
