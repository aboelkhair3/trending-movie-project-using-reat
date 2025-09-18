import React from 'react'
import { Link } from 'react-router-dom'

export default function MediaInfo({inf}) {
    return<>
<div className=' col-md-2 '> 
    <Link to={`/MoviesDetails/${inf.id}/${inf.media_type}`}>
        <div className=' position-relative'>
        {inf.poster_path?    <img src={'https://image.tmdb.org/t/p/w500/'+inf.poster_path} className='w-100' alt=""/>
:    <img src={'https://image.tmdb.org/t/p/w500/'+inf.profile_path} className='w-100' alt=""/>
}
    
    <h5>{inf.title} {inf.name}</h5>
    <div className=' vote position-absolute top-0 end-0' > {inf.vote_average?.toFixed(1)}</div>

    </div>
    
    </Link>

    </div>
    
    </>

}
