/* eslint-disable no-unused-vars */
import React, { useContext } from 'react'
import { GeneralContext } from '../Context/Context'
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute(props) {
    if(!localStorage.getItem('userToken')){
      return <Navigate to='/login'/>
    }
    else{
     return props.children
    }

}
