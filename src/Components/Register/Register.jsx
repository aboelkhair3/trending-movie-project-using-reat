/* eslint-disable no-unused-vars */
import axios from 'axios';
import React, { useContext, useState } from 'react'
import { x } from '../Context/Context';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  let navigate=useNavigate();
  // let{navigate}=useContext(x);
  let[error,setError]=useState('');
  let[spiner,setspinner]=useState(false);
  let[user,setUser]=useState({
        name:'', 
        email:'', 
        password:'', 
        rePassword:'',
        phone:''
  });


  function getUser(eventinfo){
    let my_user={...user}
    my_user[eventinfo.target.name]=eventinfo.target.value;
    setUser(my_user);
    console.log(my_user);
  }

async function getDataToApi() {
  setspinner(true);

  try {
    let { data } = await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signup`,user);
    if (data.message === "success") {
      setspinner(false);
      navigate("/login"); // redirect to login
    }
  } catch (error) {
    setspinner(false);

    // ✅ Safely catch and show error
    if (error.response) {
      // Example: "email already exists"
      setError(error.response.data.message);
    } else {
      setError("Something went wrong, please try again");
    }
  }
}


  

  function getsumbit(e){
    e.preventDefault();
    setspinner(true)
    getDataToApi();
  }








  return<>
  {error.length>0? <div className='alert alert-danger'>{error}</div>:''}
  <form onSubmit={getsumbit} >
    <label htmlFor="name">Name:</label>
    <input onChange={getUser} type="text" name='name' id='name' className=' form-control my-input my-2 '/>
    <label htmlFor="email">Email:</label>
    <input onChange={getUser}  type="email" name='email' id='email' className=' form-control my-input my-2 '/>
    <label htmlFor="password">Password:</label>
    <input onChange={getUser}  type="password" name='password' id='password' className=' form-control my-input my-2 '/>
    <label htmlFor="rePassword">RePassword:</label>
    <input onChange={getUser}  type="password" name='rePassword' id='rePassword' className=' form-control my-input my-2 '/>
    <label htmlFor="phone">Phone:</label>
    <input onChange={getUser}  type="number" name='phone' id='phone' className=' form-control my-input my-2 '/>
    <button type='sumbit' className='btn btn-info'>
      {spiner===true?<i className=' fas fa-spin fa-spinner'></i>:'Register'}
    </button> 
  </form>
  
  </>
}
