import React from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Home } from './pages/Home';
import { MainNavg } from './components/MainNavg';
import axios from 'axios';
import NuevaReceta from './pages/NuevaReceta';
import EditarReceta from './pages/EditarReceta';

const getAllRecetas = async () => {
  let AllRecetas = [];
  try {

    await axios.get('http://localhost:5000/recetas').then(res => AllRecetas = res.data);
  } catch (e) {
    console.error('Error al cargar las recetas', e);
  }
  return AllRecetas;
};

const router = createBrowserRouter([
  {
    path: "/", element: <MainNavg />, children: [
      { path: '/', element: <Home />, loader: getAllRecetas },
      { path: '/MisRecetas', element: <Home />, loader: getAllRecetas },
      { path: '/Favoritos', element: <Home />, loader: getAllRecetas },
      { path: '/NuevaReceta', element: <NuevaReceta /> },
      { path: '/EditarReceta/:id', element: <EditarReceta /> },
    ]
  }
]);

export const App = () => {
  return (
    <RouterProvider router={router} />
  )
}
