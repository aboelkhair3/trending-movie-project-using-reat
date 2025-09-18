/* eslint-disable no-unused-vars */
import { jwtDecode } from "jwt-decode";
import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";



export let GeneralContext =createContext(null);
 export default function GeneralContextProvider(props){
   let[movies,setmovies]=useState([])
   let[tv,setTv]=useState([])
   let[people,setPeople]=useState([])

    let[token,setToken]=useState(null)
    function getUserToken(){
       let encoded=localStorage.getItem('userToken')
       let decoded=jwtDecode(encoded)
       console.log(decoded);
       setToken(decoded);
    }
    return(
    <GeneralContext.Provider value={{
      token,setToken,getUserToken,movies,tv,people,setmovies,setTv,setPeople}}>
            {props.children}
    </GeneralContext.Provider>);
}
