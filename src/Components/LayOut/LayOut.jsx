import React, { useContext } from 'react'
import Navbar from '../Navbar/Navbar'
import { Outlet, useNavigate } from 'react-router-dom'
import { GeneralContext } from '../Context/Context'

export default function LayOut() {
  let navigate=useNavigate();
  let{setToken}=useContext(GeneralContext)
  function getLogOut(){
    localStorage.removeItem('userToken')
    setToken(null)
    navigate('/login')
    console.clear()

  }
  return<>
   <Navbar getLogOut={getLogOut}/>
   <div className=' container'>
    <Outlet>
   </Outlet>
   </div>


  </>
}
