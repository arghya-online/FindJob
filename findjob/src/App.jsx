import React from 'react'
import './App.css'
import { Button } from './components/ui/button'
import AppLayout from './layout/appLayout'
import LandingPage from './pages/LandingPage'
import OnBoarding from './pages/OnBoarding'
import JobListing from './pages/JobListing'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: '/',
        element: <LandingPage />
      },
      {
        path: '/onboarding',
        element: <OnBoarding />
      },
      {
        path: '/joblisting',
        element: <JobListing />
      }
    ]
  }
])

function App() {
  return <RouterProvider router={router} />
}

export default App
