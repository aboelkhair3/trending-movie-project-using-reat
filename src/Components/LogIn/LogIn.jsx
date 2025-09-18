/* eslint-disable no-unused-vars */
import axios from 'axios';
import React, { useContext, useState } from 'react'
import { GeneralContext  } from '../Context/Context';
import { useNavigate } from 'react-router-dom';
import Joi from 'joi';

export default function LogIn() {
  let{getUserToken,token,setToken}=useContext(GeneralContext)
  let navigate=useNavigate();
  let[error,setError]=useState('');
  let[errorList,setErrorList]=useState([])
  let[spiner,setspinner]=useState(false);
  let[user,setUser]=useState({
        email:'', 
        password:'', 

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
    let { data } = await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signin`,user,);
    if (data.message === "success") {
      setspinner(false);
      localStorage.setItem('userToken',data.token)
      getUserToken();
      navigate("/home"); // redirect to login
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
     setspinner(true);
     getDataToApi();
  //  let y=getValidateRegester();
  // if(y.error)
  // {
  //   setspinner(false);
  //   setErrorList(y.error.details);
    
  // }
  // else{
  //   getDataToApi();
  // }
}
 
// function getValidateRegester(){
//  let x= Joi.object({
//     email:Joi.string().email({minDomainSegments:2,tlds:{allow:['com','net']}}).required(),
//     // password:Joi.string().pattern(/^[A-Z][a-z]{3,6}/),
//   });
//   return x.validate(user,{abortEarly:false});
// }







  return<>
    {/* { errorList.map((list,index)=>{
    if(list.context.label==='password')
    {
      return <div key={index} className="alert alert-danger my-2 ">password invalid</div>

    }
    else{
     return <div key={index} className="alert alert-danger my-2 ">{list.message}</div>
    }
  } )} */}
  {error.length>0  ? <div className='alert alert-danger'>{error}</div>:''}
  <form onSubmit={getsumbit}>
    <label htmlFor="email">Email:</label>
    <input onChange={getUser}  type="email" name='email' id='email' className=' form-control my-input my-2 '/>
    <label htmlFor="password">Password:</label>
    <input onChange={getUser}  type="password" name='password' id='password' className=' form-control my-input my-2 '/>
    <button type='sumbit' className='btn btn-info'>
      {spiner===true?<i className=' fas fa-spin fa-spinner'></i>:'LogIn'}
    </button> 
  </form>
  
  </>
}
