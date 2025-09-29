/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useContext, useEffect } from 'react'
import { createBrowserRouter, createHashRouter, RouterProvider } from 'react-router-dom'
import LayOut from './Components/LayOut/LayOut'
import Home from './Components/Home/Home'
import LogIn from './Components/LogIn/LogIn'
import Register from './Components/Register/Register'
import TvShows from './Components/TvShows/TvShows'
import Movies from './Components/Movies/Movies'
import Profile from './Components/Profile/Profile'
import Networks from './Components/Networks/Networks'
import People from './Components/People/People'
import GeneralContextProvider, { GeneralContext } from './Components/Context/Context'
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute'
import MoviesDetails from './Components/MoviesDetails/MoviesDetails'
import SearchResults from './Components/SearchResults/SearchResults'


export default function App() {
  useEffect(()=>{
    if(localStorage.getItem('userToken')!==null)
    getUserToken();
  },[])
  let{getUserToken}=useContext(GeneralContext)
    let routers=createHashRouter([
        {path:'/',element:<LayOut/>,children:[
          {path:'home',element:<ProtectedRoute><Home/></ProtectedRoute>},
          {index:true,element: <LogIn/>},
          {path:'/register',element:<Register/>},
          {path:'tv',element:  <ProtectedRoute><TvShows/></ProtectedRoute>},
          {path:'movies',element:<ProtectedRoute><Movies/></ProtectedRoute>},
          {path:'profile',element:<ProtectedRoute><Profile/></ProtectedRoute>},
          {path:'Networks',element:<ProtectedRoute><Networks/></ProtectedRoute>},
          {path:'MoviesDetails/:id/:media_type/',element:<ProtectedRoute><MoviesDetails key={Date.now()}/></ProtectedRoute>},
          {path:'people',element:<ProtectedRoute><People/></ProtectedRoute>},
           { path: 'search/:query', element: <ProtectedRoute><SearchResults /></ProtectedRoute> },
          
        ]}
    ])

  return <>
  
      <RouterProvider router={routers}/>
 
  </>
}
