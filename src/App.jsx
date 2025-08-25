import React from 'react';
import './App.css';
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';
import Home from './pages/Home';
import Crew from './pages/Crew';
import Destination from './pages/Destination';
import Technology from './pages/Technology';

export default function App() {
  function PageLayout() {  
    return (
      <>
        <Outlet/>
      </>
    );
  }

  const pageRoutes = createBrowserRouter([
    {
      path: "/",
      element: <PageLayout />,
      children: [
        {
          path: "/",
          element: <Home />
        },
        {
          path: "/crew",
          element: <Crew />
        },
        {
          path: "/destination",
          element: <Destination />
        },
        {
          path: "/technology",
          element: <Technology />
        },
      ]
    }
  ]);
  return (
    <div>
      <RouterProvider router={pageRoutes}></RouterProvider>
    </div>
  ); 
};

