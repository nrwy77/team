import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ErrorPage from './Page/ErrorPage';
import AboutPage from './Page/AboutPage';
import ContactPage from './Page/ContactPage';
import HomePage from './Page/HomePage';

const myRouter=createBrowserRouter([{
  path:"/",
  element:<App />,
  errorElement:<ErrorPage />,
  children:[
    {
      path:"/",
     element: <HomePage/>
    },
    {
      path:"/about",
      element: <AboutPage />
    },
    {
      path:"/contact",
      element:<ContactPage/>
    },
  ]
}])

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={myRouter} />
  </React.StrictMode>
);


