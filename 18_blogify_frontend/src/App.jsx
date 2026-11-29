import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./routes/MainLayout";
import Blog from "./components/Blog";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddBlog from "./components/AddBlog";
import UpdateBlog from "./components/UpdateBlog";
import User from "./components/User";
import Dashboard from "./components/Dashboard";
import Profile from "./pages/Profile";
import UpdateProfile from "./pages/UpdateProfile";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index:true,
        element:<Dashboard/>
      },
      
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "add-blog",
        element: <AddBlog />,
      },
      {
        path: "/update/:id",
        element: <UpdateBlog />,
      },
      {
        path:"/users",
        element:<User/>
      },
      {
        path: "blogs",
        element: <Blog />,
      },
      {
        path:"/profile",
        element:<Profile/>
      },
      {
        path:"/update-profile",
        element:<UpdateProfile/>
      }
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
