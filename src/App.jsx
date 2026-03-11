import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout'
import Home from './Components/Home/Home'
import Login from './Components/Login/Login'
import Register from './Components/Register/Register'
import Notfound from './Components/Notfound/Notfound'
import { HeroUIProvider } from "@heroui/react";
import Profile from './Components/Profile/Profile';
import AuthContextProvider from './Context/AuthContext'
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute'
import ProtectedRoute2 from './Components/ProtectedRoute2/ProtectedRoute2'
import { QueryClientProvider, QueryClient } from "@tanstack/react-query"
import PostDetails from './Components/PostDetails/PostDetails'
import { ToastContainer, toast } from 'react-toastify';
import { useNetworkState } from 'react-use'
import DetectOffline from './Components/DetectOffline/DetectOffline'







const router = createBrowserRouter([{
  path: "",
  element: <Layout />,
  children: [
    { index: true, element: <ProtectedRoute> <Home /> </ProtectedRoute> },
    { path: "home", element: <ProtectedRoute> <Home /> </ProtectedRoute> },
    { path: "login", element: <ProtectedRoute2> <Login /> </ProtectedRoute2> },
    { path: "profile", element: <ProtectedRoute> <Profile /> </ProtectedRoute> },
    { path: "register", element: <ProtectedRoute2> <Register /> </ProtectedRoute2> },
    { path: "postdetails/:id", element: <ProtectedRoute> <PostDetails /> </ProtectedRoute> },
    { path: "*", element: <Notfound /> }
  ],
},
]);


const query = new QueryClient();

export default function App() {
  const { online } = useNetworkState()
  return <>
    {!online && <DetectOffline />}
    <QueryClientProvider client={query}>
      <AuthContextProvider>
        <HeroUIProvider>

          <RouterProvider router={router}></RouterProvider>
          <ToastContainer>

          </ToastContainer>

        </HeroUIProvider>

      </AuthContextProvider>
    </QueryClientProvider>
  </>
}
