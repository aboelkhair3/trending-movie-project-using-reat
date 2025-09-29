// 
/* eslint-disable no-unused-vars */
import axios from 'axios';
import Joi from 'joi';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

export default function Register() {
 
  let navigate=useNavigate();
  let[error,setError]=useState('')
  let [errorList,setErrorList]=useState([])
  let[spineer,setSpinner]=useState(false)
  let[user,setUser]=useState({
        name:'', 
        email:'', 
        password:'', 
        rePassword:'',
        phone:''
  });


function getUserData(eventInfo){
let my_user={...user}
my_user[eventInfo.target.name]=eventInfo.target.value;
setUser(my_user);
console.log(my_user)
}


async function sendUserDataToApi() {
  setSpinner(true);

  try {
    let { data } = await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signup`,user,);

    if (data.message === "success") {
      setSpinner(false);
      navigate("/"); // redirect to login
    }
  } catch (error) {
    setSpinner(false);

    // ✅ Safely catch and show error
    if (error.response) {
      // Example: "email already exists"
      setError(error.response.data.message);
    } else {
      setError("Something went wrong, please try again");
    }
  }
}



function getRestirationForm(e){
  e.preventDefault();
  setSpinner(true)
  let y=getValidateRegester();
  if(y.error)
  {
    setSpinner(false);
    setErrorList(y.error.details);
    
  }
  else{
    setSpinner(true);  /////// mn 3andy deh
    sendUserDataToApi();


  }
}
function getValidateRegester(){
 let x= Joi.object({
    name:Joi.string().min(3).max(50).required(),
    email:Joi.string().email({minDomainSegments:2,tlds:{allow:['com','net']}}).required(),
    phone:Joi.number().required(),
    password:Joi.string().pattern(/^[A-Z][a-z]{3,6}/),
    rePassword:Joi.string().pattern(/^[A-Z][a-z]/),
  });
  return x.validate(user,{abortEarly:false});
}

  return <>
  { errorList.map((list,index)=>{
    if(list.context.label==='password')
    {
      return <div key={index} className="alert alert-danger my-2 ">password invalid</div>

    }
    else{
     return <div key={index} className="alert alert-danger my-2 ">{list.message}</div>
    }
  } )}

  {error.length >0 ?<div className="alert alert-danger my-2 ">{error}</div>:''}
    <div>
    <h2 className='h3 text-center'>Create Account</h2>
    <p className='text-center'>Get started with your free account</p>
  </div>
  <form onSubmit={getRestirationForm} >
    <label htmlFor="name"> Name :</label>
    <input onChange={getUserData} type="text" className=' form-control my-input my-2 ' name='name' id='name'/>
    <label htmlFor="email"> Email :</label>
    <input  onChange={getUserData}type="email" className=' form-control my-input my-2 ' name='email' id='email'/>
    <label htmlFor="password"> Password :</label>
    <input   onChange={getUserData}type="password" className=' form-control my-input my-2 ' name='password' id='password'/>
    <label htmlFor="rePassword"> RePassword :</label>
    <input   onChange={getUserData}type="Password" className=' form-control my-input my-2 ' name='rePassword' id='rePassword'/>
    <label htmlFor="phone"> Phone :</label>
    <input  onChange={getUserData} type="number" className=' form-control my-input my-2 ' name='phone' id='phone'/>
    
    <button type='submit' className=' btn btn-info  justify-content-center'> 
      {spineer===true?<i className='fas fa-spinner fa-spin '></i>:'register'}</button>
  </form>
  </>
}

	


// // async function sendUserDataToApi() {
// //   setSpinner(true);

// //   try {
// //     let { data } = await axios.post(
// //       `https://ecommerce.routemisr.com/api/v1/auth/signup`,
// //       user,
    
// //     );

// //     if (data.message === "success") {
// //       setSpinner(false);
// //       // navigate("/login"); // redirect to login
// //     }
// //   } catch (error) {
// //     setSpinner(false);

// //     // ✅ Safely catch and show error
// //     if (error.response) {
// //       // Example: "email already exists"
// //       setError(error.response.data.message);
// //     } else {
// //       setError("Something went wrong, please try again");
// //     }
// //   }
// // }




// // async function sendUserDataToApi(){
  
// // let{data}= await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signup`,user)
// // if(data.message === 'success'){
// //     setSpinner(false);

// //     navigate('/login')

// //   // login or whatever
// // }
// // else{
// //     setSpinner(false);

// //   setError(data.message)

// // }
