import React from 'react'
import { Link } from 'react-router-dom'

export default function MediaInfo({inf}) {
    return<>
<div className=' col-md-2 '> 
    <Link to={`/MoviesDetails/${inf.id}/${inf.media_type}`}>
        <div className=' position-relative'>
 
        {inf.poster_path || inf.profile_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500/${inf.poster_path || inf.profile_path}`}
            className='w-100'
            alt={inf.title || inf.name}
          />
        ) : (
          <div className="no-image-placeholder d-flex justify-content-center align-items-center w-100" style={{ height: '278px', backgroundColor: '#131722' }}>
            <i className="fas fa-question-circle fa-3x"></i>
          </div>
        )}
    
    <h5 className=' text-center'>{inf.title} {inf.name}</h5>
    <div className=' vote position-absolute top-0 end-0' > {inf.vote_average?.toFixed(1)}</div>

    </div>
    
    </Link>

    </div>
    
    </>

}
