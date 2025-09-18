/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import axios from 'axios'
import React, { useContext, useEffect } from 'react'
import { GeneralContext } from '../Context/Context';
import MediaInfo from '../MediaInfo/MediaInfo';
import { Helmet } from 'react-helmet';

export default function Home() {
let{movies,tv,people,setmovies,setTv,setPeople}=useContext(GeneralContext);


async function getDataType(mediaType,callback) {
  let {data}=await axios.get(`https://api.themoviedb.org/3/trending/${mediaType}/week?api_key=4806554adfdd4433fec9e969ce6fa83a`)
  callback(data.results);
  console.log(data.results);
}
useEffect(()=>{
  getDataType('movie',setmovies);
  getDataType('tv',setTv);
  getDataType('person',setPeople);
},[])


  return <>
         <Helmet>
                <meta charSet="utf-8" />
                <title>Home</title>
                <link rel="canonical" href="http://mysite.com/example" />
            </Helmet>
  <div className="row py-5">
    <div className=' col-md-4 d-flex align-items-center'>
      <div className=''>
        <div className='border w-25 mb-3'> </div>
      <div><h2 className='h3'>Trending <br/> movies<br/> to watch now</h2></div>
      <p className='  py-2 below'> movies to be watched righ now </p>
      <div className='border  w-100 mt-3'> </div>
        
      </div>


    </div>
      {movies.slice(0,10).map((inf,index)=><MediaInfo key={index} inf={inf}/>)}
  
    
  </div>
  <div className="row py-5">
    <div className=' col-md-4 d-flex align-items-center'>
      <div className=''>
        <div className='border w-25 mb-3'> </div>
      <div><h2 className='h3'>Trending <br/> tv-shows<br/> to watch now</h2></div>
      <p className='  py-2 below'> tv-shows to be watched righ now </p>
      <div className='border  w-100 mt-3'> </div>
        
      </div>


    </div>
      {tv.slice(0,10).map((inf,index)=><MediaInfo key={index} inf={inf}/>)}
  
    
  </div>
  
  <div className="row py-5">
    <div className=' col-md-4 d-flex align-items-center'>
      <div className=''>
        <div className='border w-25 mb-3'> </div>
      <div><h2 className='h3'>Trending <br/> tv-shows<br/> to watch now</h2></div>
      <p className='  py-2 below'> tv-shows to be watched righ now </p>
      <div className='border  w-100 mt-3'> </div>
        
      </div>


    </div>
      {people.slice(0,10).map((inf,index)=><MediaInfo key={index} inf={inf}/>)}
  
    
  </div>
  
  
  
  </>
}
