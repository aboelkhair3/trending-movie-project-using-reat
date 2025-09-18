/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet';
import { Link, useNavigate, useParams } from 'react-router-dom'

export default function MoviesDetails() {
  let navigate=useNavigate();
let {id,media_type}=useParams();
let[details,setDetails]=useState({})
let[similar,setSimilar]=useState([])


function getback(){
  navigate('/home')
}
   async function getMoviesDetails(id,mediaType){
    let{data}=await axios.get(`https://api.themoviedb.org/3/${mediaType}/${id}?api_key=4806554adfdd4433fec9e969ce6fa83a&language=en-US`)
    setDetails(data);
   }
     async function getSimilar(id1,name){
    let{data}=await axios.get(`https://api.themoviedb.org/3/${name}/${id1}/similar?api_key=4806554adfdd4433fec9e969ce6fa83a&language=en-US&page=1`)
    setSimilar(data.results);
    console.log(data.results)
   }
 
   
   


   useEffect(()=>{

    getMoviesDetails(id,media_type);
    if(media_type==='movie'||media_type==='tv'){
    getSimilar(id,media_type);
    }
   },[id, media_type])
  return <>
           <Helmet>
                <meta charSet="utf-8" />
                <title>{details.title?details.title:details.name}</title>
                <link rel="canonical" href="http://mysite.com/example" />
            </Helmet>

  <div className='row'>
    <div className='col-md-3 '>
        {details.poster_path? <img src={'https://image.tmdb.org/t/p/w500/'+details.poster_path} className='w-100' alt=""/>
         :<img src={'https://image.tmdb.org/t/p/w500/'+details.profile_path} className='w-100' alt=""/> } 

      </div>
    <div className="col-md-9">
        <h3 className='h4'> Name: {details.title}{details.name}</h3>




        <br/>

        <p className='h5'><span className='span2'>overview:</span><br/>{details.overview}</p>
        <br/>

            <div>
              <span className='span1 pe-2'>Rate:</span>
             <span className='vote'>{details.vote_average?.toFixed(1)}</span>
             </div>
            <div>
            
              <h3 className='h5 my-5 '>Release_date: {details.release_date}</h3>
            </div>
                     <br/>
        <br/>

        <br/>

       <button onClick={getback} className='btn btn-info '>Back to home</button>     
    </div>
  </div>

<div className='row py-5'>
  <div className='col-md-12'>
    {media_type==='movie'||media_type==='tv'?    <h3>Similar {media_type==='movie'?'Movies':'Tv_shows'}</h3>
:''}
  </div>
  {similar.filter((vot)=>vot.vote_average!==0).map((simi,index)=>(<div key={index} className='col-md-2'>
    <Link to={`/MoviesDetails/${simi.id}/${media_type}`}>
        <div className=' position-relative'>
        {simi.poster_path? <img src={'https://image.tmdb.org/t/p/w500/'+simi.poster_path} className='w-100' alt=""/>
        :<img src={'https://image.tmdb.org/t/p/w500/'+simi.profile_path} className='w-100' alt=""/> } 
        <h3 className='h4'>{simi.title}{simi.name}</h3>
        <div className=' vote  position-absolute top-0 end-0'>{simi.vote_average?.toFixed(1)}</div>
        <h3 className='h5 my-5 '>Release_date: {details.release_date}</h3>

    </div>
    
    </Link>


  </div>

  ))}
</div>
  </>
}



