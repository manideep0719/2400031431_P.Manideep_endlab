import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';


const router = createBrowserRouter([
  {
    path: '/',
    element: <Login />,
  },
  {
  
    element: <ProtectedRoute />,
    children: [
      {
        path: 'dashboard', 
        element: <Dashboard />,
      },
     
    ],
  },

  {
    path: '*',
    element: <div>404 Not Found</div>,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
