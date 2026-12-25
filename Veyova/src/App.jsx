import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from './routes/MainLayout.jsx'
import Booking from './components/pages/Booking.jsx';
import Inquiry from './components/pages/Inquiry.jsx';
import ErrorPage from './components/ui/ErrorPage.jsx';
import Loading from './components/ui/Loading.jsx';
import MyBookings from './components/pages/MyBookings.jsx';

const CarouselComponent = lazy(()=>import("./components/pages/Home.jsx"));
const Trips = lazy(()=>import("./components/pages/Trips.jsx"));
const TripDetails = lazy(()=>import("./components/pages/TripDetails.jsx"));
const Login = lazy(()=>import("./components/pages/Login.jsx"));
const Payment = lazy(()=>import("./components/pages/Payment.jsx"));


const App = () => {

  const router = createBrowserRouter([
    {
      path:"/",
      element:<MainLayout/>,
      errorElement:<ErrorPage/>,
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
        },
        {
          path:"booking/:id",
          element:<Booking/>
        },
        {
          path:"payment/:id",
          element:<Payment/>
        },
        {
          path:"Inquiry/:id",
          element:<Inquiry/>
        },
        {
          path:"myBookings",
        element:<MyBookings/>
        }
        
        
      ]
    }
  ])
  return (
    <>
    <Suspense fallback={<Loading/>}>
      <RouterProvider router={router}></RouterProvider>
    </Suspense>
      
    </>
  )
}

export default App
