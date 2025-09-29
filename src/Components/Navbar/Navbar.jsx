/* eslint-disable no-unused-vars */
import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { GeneralContext } from '../Context/Context'

export default function Navbar({getLogOut}) {
  let{token}=useContext(GeneralContext)
  let navigate=useNavigate();
    let [searchQuery, setSearchQuery] = useState('');

  let handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== '') {
      navigate(`/search/${searchQuery}`);
    }
  };
  return <>

<nav className=' d-flex  justify-content-between'>
  <div className=' my-2 px-3 align-items-center d-flex '>
    <h1 className='pe-2'>Noxe</h1>

    {token?  <ul className=' list-unstyled d-flex align-items-center m-0 '>
    <li className='px-2'><Link to='/home'>Home</Link></li>
    <li className='px-2'><Link to='/movies'>Movies</Link></li>
    <li className='px-2'><Link to='/tv'>TV-Shows</Link></li>
    <li className='px-2'><Link to='/people'>People</Link></li>
    {/* <li className='px-2'><Link to='/Networks'>Networks</Link></li> */}
  </ul>:''}
 

   </div>




 
    <div className=' align-items-center my-2 px-2 d-flex'>
      {token?      <form onSubmit={handleSearch}>
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search..."
              className="form-control"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </form>:''}
 
      <i className='fab mx-1 fa-facebook'></i>
      <i className='fab mx-1 fa-instagram'></i>
      <i className='fab mx-1 fa-whatsapp'></i>
      <i className='fab mx-1 fa-youtube'></i>

  
  <ul className=' list-unstyled d-flex align-items-center m-0 '>
    {token?<>    <li className='px-2 pointer' ><span onClick={getLogOut} >LogOut</span></li>
    {/* <li className='px-2'><Link to='/profile'>Profile</Link></li> */}
    </>
    :<>    <li className='px-2'><Link to='/'>LogIn</Link></li>
    <li className='px-2'><Link to='/register'>Register</Link></li></>}


    {/* <li className='px-2'><Link to='profile'>Profile</Link></li> */}
  </ul>
  </div>
</nav>
  
  
  
  
  </>
}
