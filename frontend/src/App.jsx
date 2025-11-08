import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast"; 

// Pages
import Dashboard from "./pages/Home/Dashboard";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
]);

function App() {
  return (
    <div>
      {/* ✅ Router for navigation */}
      <RouterProvider router={router} />

      {/* ✅ Global Toaster (for all pages) */}
      <Toaster
        position="top-right"
        toastOptions={{
          className: "",
          style: {
            fontSize: "13px",
          },
        }}
      />
    </div>
  );
}

export default App;
