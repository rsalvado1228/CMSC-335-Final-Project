import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Home";
import Syllabus from "./Syllabus";
import Schedule from "./Schedule";
import Root from "./Root";

const router = createBrowserRouter([
  { path: "/", element: <Root />,
    children: [
      { index: true, element: <Home />},
      { path: "/home", element: <Home /> },
      { path: "/syllabus", element: <Syllabus /> },
      { path: "/schedule", element: <Schedule /> },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={router} />);
