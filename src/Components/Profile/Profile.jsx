import React, { useContext } from 'react'
import { GeneralContext } from '../Context/Context';

export default function Profile() {
  let{token}=useContext(GeneralContext)


  let{name,email,id}=token;
  return <>
  <div>
    <h5>Name: {name}</h5>
    <h5>email: {email}</h5>
    <h5>id: {id}</h5>
  </div>
  
  
  </>
}
