import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Home from './components/Home'
import Dashboard from './components/Dashboard'
import About from './components/About'
import Navbar from './components/Navbar'
import ParamComp from './components/ParamComp'

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <div><Navbar /> <Home /></div>
    },
    {
      path: '/dashboard',
      element: <Dashboard />
    },
    {
      path: '/about',
      element: <About />
    },
    {
      path: '/student/:id',
      element: <ParamComp />
    }
  ]
)
function App() {

  return (
    <div>
      <RouterProvider router={router} />
  
    </div>
  )
}

export default App
