import React, { useState, useEffect } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './style.css';
import RootLayout from './layout/RootLayout';
import DataRender from './pages/DataRender';
import Counter from './pages/Counter';
import Form from './pages/Form';

const router = createBrowserRouter([
  {
    path: '/', element: <RootLayout />,
    children: [
      { index: true, element: <DataRender /> },
      { path:'/counter', element: <Counter />},
      { path:'/form', element:<Form/>}
    ]
  }
])

export default function App() {
  return(
    <RouterProvider router={router}/>
  )
}
