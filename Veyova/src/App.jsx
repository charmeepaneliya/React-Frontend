import React, { lazy, Suspense } from 'react'
import { BrowserRouter, createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from './routes/MainLayout.jsx'
// import CarouselComponent from './components/pages/Home'
// import Trips from './components/pages/Trips.jsx'
// import TripDetails from './components/pages/TripDetails.jsx'
// import Login from './components/pages/Login.jsx'

const CarouselComponent = lazy(()=>import("./components/pages/Home.jsx"));
const Trips = lazy(()=>import("./components/pages/Trips.jsx"));
const TripDetails = lazy(()=>import("./components/pages/TripDetails.jsx"));
const Login = lazy(()=>import("./components/pages/Login.jsx"));


const App = () => {

  const router = createBrowserRouter([
    {
      path:"/",
      element:<MainLayout/>,
      children:[
        {
          index:true,
          element:<CarouselComponent/>
        },
        {
          path:"trips",
          element:<Trips/>
        },
        {
          path:"trips/:id",
          element:<TripDetails/>
        },
        {
          path:"auth",
          element:<Login/>
        }
      ]
    }
  ])
  return (
    <>
    <Suspense fallback={<h3 className='text-center mt-5'>Loading...</h3>}>
      <RouterProvider router={router}></RouterProvider>
    </Suspense>
      
    </>
  )
}

export default App
