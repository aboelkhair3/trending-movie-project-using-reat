# .gitignore

```
# See https://help.github.com/articles/ignoring-files/ for more about ignoring files.

# dependencies
/node_modules
/.pnp
.pnp.js

# testing
/coverage

# production
/build

# misc
.DS_Store
.env.local
.env.development.local
.env.test.local
.env.production.local

npm-debug.log*
yarn-debug.log*
yarn-error.log*

```

# package.json

```json
{
  "name": "app2",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "@fortawesome/fontawesome-free": "^7.0.1",
    "@testing-library/dom": "^10.4.1",
    "@testing-library/jest-dom": "^6.8.0",
    "@testing-library/react": "^16.3.0",
    "@testing-library/user-event": "^13.5.0",
    "axios": "^1.11.0",
    "bootstrap": "^5.3.8",
    "joi": "^18.0.1",
    "jwt-decode": "^4.0.0",
    "react": "^19.1.1",
    "react-detect-offline": "^2.4.5",
    "react-dom": "^19.1.1",
    "react-helmet": "^6.1.0",
    "react-router-dom": "^7.8.2",
    "react-scripts": "5.0.1",
    "web-vitals": "^2.1.4"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": [
      "react-app",
      "react-app/jest"
    ]
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  }
}

```

# public\favicon.ico

This is a binary file of the type: Binary

# public\index.html

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <link rel="icon" href="%PUBLIC_URL%/favicon.ico" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#000000" />
    <meta
      name="description"
      content="Web site created using create-react-app"
    />
    <link rel="apple-touch-icon" href="%PUBLIC_URL%/logo192.png" />
    <!--
      manifest.json provides metadata used when your web app is installed on a
      user's mobile device or desktop. See https://developers.google.com/web/fundamentals/web-app-manifest/
    -->
    <link rel="manifest" href="%PUBLIC_URL%/manifest.json" />
    <!--
      Notice the use of %PUBLIC_URL% in the tags above.
      It will be replaced with the URL of the `public` folder during the build.
      Only files inside the `public` folder can be referenced from the HTML.

      Unlike "/favicon.ico" or "favicon.ico", "%PUBLIC_URL%/favicon.ico" will
      work correctly both with client-side routing and a non-root public URL.
      Learn how to configure a non-root public URL by running `npm run build`.
    -->
    <title>React App</title>
  </head>
  <body>
    <noscript>You need to enable JavaScript to run this app.</noscript>
    <div id="root"></div>
    <!--
      This HTML file is a template.
      If you open it directly in the browser, you will see an empty page.

      You can add webfonts, meta tags, or analytics to this file.
      The build step will place the bundled scripts into the <body> tag.

      To begin the development, run `npm start` or `yarn start`.
      To create a production bundle, use `npm run build` or `yarn build`.
    -->
  </body>
</html>

```

# public\logo192.png

This is a binary file of the type: Image

# public\logo512.png

This is a binary file of the type: Image

# public\manifest.json

```json
{
  "short_name": "React App",
  "name": "Create React App Sample",
  "icons": [
    {
      "src": "favicon.ico",
      "sizes": "64x64 32x32 24x24 16x16",
      "type": "image/x-icon"
    },
    {
      "src": "logo192.png",
      "type": "image/png",
      "sizes": "192x192"
    },
    {
      "src": "logo512.png",
      "type": "image/png",
      "sizes": "512x512"
    }
  ],
  "start_url": ".",
  "display": "standalone",
  "theme_color": "#000000",
  "background_color": "#ffffff"
}

```

# public\robots.txt

```txt
# https://www.robotstxt.org/robotstxt.html
User-agent: *
Disallow:

```

# README.md

```md
# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

```

# src\App.css

```css
.App {
  text-align: center;
}

.App-logo {
  height: 40vmin;
  pointer-events: none;
}

@media (prefers-reduced-motion: no-preference) {
  .App-logo {
    animation: App-logo-spin infinite 20s linear;
  }
}

.App-header {
  background-color: #282c34;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: calc(10px + 2vmin);
  color: white;
}

.App-link {
  color: #61dafb;
}

@keyframes App-logo-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

```

# src\App.jsx

```jsx
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useContext, useEffect } from 'react'
import { createBrowserRouter, createHashRouter, RouterProvider } from 'react-router-dom'
import LayOut from './Components/LayOut/LayOut'
import Home from './Components/Home/Home'
import LogIn from './Components/LogIn/LogIn'
import Register from './Components/Register/Register'
import TvShows from './Components/TvShows/TvShows'
import Movies from './Components/Movies/Movies'
import Profile from './Components/Profile/Profile'
import Networks from './Components/Networks/Networks'
import People from './Components/People/People'
import GeneralContextProvider, { GeneralContext } from './Components/Context/Context'
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute'
import MoviesDetails from './Components/MoviesDetails/MoviesDetails'
import SearchResults from './Components/SearchResults/SearchResults'


export default function App() {
  useEffect(()=>{
    if(localStorage.getItem('userToken')!==null)
    getUserToken();
  },[])
  let{getUserToken}=useContext(GeneralContext)
    let routers=createHashRouter([
        {path:'/',element:<LayOut/>,children:[
          {path:'home',element:<ProtectedRoute><Home/></ProtectedRoute>},
          {index:true,element: <LogIn/>},
          {path:'/register',element:<Register/>},
          {path:'tv',element:  <ProtectedRoute><TvShows/></ProtectedRoute>},
          {path:'movies',element:<ProtectedRoute><Movies/></ProtectedRoute>},
          {path:'profile',element:<ProtectedRoute><Profile/></ProtectedRoute>},
          {path:'Networks',element:<ProtectedRoute><Networks/></ProtectedRoute>},
          {path:'MoviesDetails/:id/:media_type/',element:<ProtectedRoute><MoviesDetails key={Date.now()}/></ProtectedRoute>},
          {path:'people',element:<ProtectedRoute><People/></ProtectedRoute>},
           { path: 'search/:query', element: <ProtectedRoute><SearchResults /></ProtectedRoute> },
          
        ]}
    ])

  return <>
  
      <RouterProvider router={routers}/>
 
  </>
}

```

# src\App.test.js

```js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});

```

# src\Components\About\About.jsx

```jsx

```

# src\Components\Context\Context.js

```js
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

```

# src\Components\Footer\Footer.jsx

```jsx
import React from 'react'

export default function Footer() {
  return (
    <div>
      
    </div>
  )
}

```

# src\Components\Home\Home.jsx

```jsx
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
      <div><h2 className='h3'>Trending <br/> TV-Shows<br/> to watch now</h2></div>
      <p className='  py-2 '> TV-Shows to be watched righ now </p>
      <div className='border  w-100 mt-3'> </div>
        
      </div>


    </div>
      {tv.slice(0,10).map((inf,index)=><MediaInfo key={index} inf={inf}/>)}
  
    
  </div>
  
  <div className="row py-5">
    <div className=' col-md-4 d-flex align-items-center'>
      <div className=''>
        <div className='border w-25 mb-3'> </div>
       <div><h2 className='h3'>Trending <br/> Actors</h2></div>
      <div className='border  w-100 mt-3'> </div>
        
      </div>


    </div>
      {people.slice(0,10).map((inf,index)=><MediaInfo key={index} inf={inf}/>)}
  
    
  </div>
  
  
  
  </>
}

```

# src\Components\LayOut\LayOut.jsx

```jsx
import React, { useContext } from 'react'
import Navbar from '../Navbar/Navbar'
import { Outlet, useNavigate } from 'react-router-dom'
import { GeneralContext } from '../Context/Context'

export default function LayOut() {
  let navigate=useNavigate();
  let{setToken}=useContext(GeneralContext)
  function getLogOut(){
    localStorage.removeItem('userToken')
    setToken(null)
    navigate('/')
    console.clear()

  }
  return<>
   <Navbar getLogOut={getLogOut}/>
   <div className=' container'>
    <Outlet>
   </Outlet>
   </div>


  </>
}

```

# src\Components\LogIn\LogIn.jsx

```jsx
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

```

# src\Components\MediaInfo\MediaInfo.jsx

```jsx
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
    
    <h5 className=' text-center'>{inf.title} {inf.name}</h5>
    <div className=' vote position-absolute top-0 end-0' > {inf.vote_average?.toFixed(1)}</div>

    </div>
    
    </Link>

    </div>
    
    </>

}

```

# src\Components\Movies\Movies.jsx

```jsx
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import axios from 'axios'
import React, { useContext, useEffect } from 'react'
import { GeneralContext } from '../Context/Context';
import MediaInfo from '../MediaInfo/MediaInfo';
import { Helmet } from 'react-helmet';

export default function Movies() {
let{movies,tv,people,setmovies,setTv,setPeople}=useContext(GeneralContext);


async function getDataType(mediaType,callback) {
  let {data}=await axios.get(`https://api.themoviedb.org/3/trending/${mediaType}/week?api_key=4806554adfdd4433fec9e969ce6fa83a`)
  callback(data.results);
  console.log(data.results);
}
useEffect(()=>{
  getDataType('movie',setmovies);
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
      {movies.map((inf,index)=><MediaInfo key={index} inf={inf}/>)}
  
    
  </div>

  
    
  
  
  
  
  </>
}

```

# src\Components\MoviesDetails\MoviesDetails.jsx

```jsx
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
        <h3 className='h4 '> Name: {details.title}{details.name}</h3>




        <br/>

        <p className='h5 mb-3'><span className='span2 mb-4'>overview :</span><br/><br/>{details.overview}</p>
        <br/>

            <div>
              <span className='span1 pe-2'>Rating:</span>
             <span className=''>{details.vote_average?.toFixed(1)}</span>
             </div>
            <div>
            
              <h3 className='h5 my-5 '>Release Date: {details.release_date}</h3>
            </div>
                     
             <button onClick={getback} className='btn  '>Back to home</button>     
    </div>
  </div>

<div className='row py-5'>
  <div className='col-md-12'>
    {media_type==='movie'||media_type==='tv'?    <h3>Similar {media_type==='movie'?'Movies':'Tv_shows'}</h3>
:''}
  </div>
  {similar.filter((vot)=>vot.vote_average!==0).map((simi,index)=>(<div key={index} className='col-md-2'>
    <Link to={`/MoviesDetails/${simi.id}/${media_type}`}>
        <div className=' position-relative '>
        {simi.poster_path? <img src={'https://image.tmdb.org/t/p/w500/'+simi.poster_path} className='w-100' alt=""/>
        :<img src={'https://image.tmdb.org/t/p/w500/'+simi.profile_path} className='w-100' alt=""/> } 
        <h3 className='h4 text-center'>{simi.title}{simi.name} <br/></h3>
        <div className=' vote  position-absolute top-0 end-0'>{simi.vote_average?.toFixed(1)}</div>

    </div>
    
    </Link>


  </div>

  ))}
</div>
  </>
}




```

# src\Components\Navbar\Navbar.jsx

```jsx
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
    <li className='px-2'><Link to='/profile'>Profile</Link></li></>
    :<>    <li className='px-2'><Link to='/'>LogIn</Link></li>
    <li className='px-2'><Link to='/register'>Register</Link></li></>}


    {/* <li className='px-2'><Link to='profile'>Profile</Link></li> */}
  </ul>
  </div>
</nav>
  
  
  
  
  </>
}

```

# src\Components\Networks\Networks.jsx

```jsx
import React from 'react'

export default function Networks() {
  return (
    <div>
      <h1>heloooooooooooooooooo</h1>
    </div>
  )
}

```

# src\Components\People\People.jsx

```jsx
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import axios from 'axios'
import React, { useContext, useEffect } from 'react'
import { GeneralContext } from '../Context/Context';
import MediaInfo from '../MediaInfo/MediaInfo';
import { Helmet } from 'react-helmet';

export default function People() {
let{movies,tv,people,setmovies,setTv,setPeople}=useContext(GeneralContext);


async function getDataType(mediaType,callback) {
  let {data}=await axios.get(`https://api.themoviedb.org/3/trending/${mediaType}/week?api_key=4806554adfdd4433fec9e969ce6fa83a`)
  callback(data.results);
  console.log(data.results);
}
useEffect(()=>{

  getDataType('person',setPeople);
},[])


  return <>
         <Helmet>
                <meta charSet="utf-8" />
                <title>Actors</title>
                <link rel="canonical" href="http://mysite.com/example" />
            </Helmet>

  
  <div className="row py-5">
    <div className=' col-md-4 d-flex align-items-center'>
      <div className=''>
        <div className='border w-25 mb-3'> </div>
      <div><h2 className='h3'>Trending <br/> actors</h2></div>
      <div className='border  w-100 mt-3'> </div>   
      </div>
    </div>
      {people.slice(0,10).map((inf,index)=><MediaInfo key={index} inf={inf}/>)}
  
    
  </div>
  
  
  
  </>
}

```

# src\Components\Profile\Profile.jsx

```jsx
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

```

# src\Components\ProtectedRoute\ProtectedRoute.jsx

```jsx
/* eslint-disable no-unused-vars */
import React, { useContext } from 'react'
import { GeneralContext } from '../Context/Context'
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute(props) {
    if(!localStorage.getItem('userToken')){
      return <Navigate to='/'/>
    }
    else{
     return props.children
    }

}


```

# src\Components\Register\Register.jsx

```jsx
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

```

# src\Components\SearchResults\SearchResults.jsx

```jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import MediaInfo from '../MediaInfo/MediaInfo';

export default function SearchResults() {
  let { query } = useParams();
  let [results, setResults] = useState([]);
  let [loading, setLoading] = useState(true);
  async function getSearchResults(searchQuery) {
    try {
      setLoading(true);
      let { data } = await axios.get(
        `https://api.themoviedb.org/3/search/multi?api_key=4806554adfdd4433fec9e969ce6fa83a&language=en-US&query=${searchQuery}&page=1`
      );
      setResults(data.results);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching search results:', error);
      setLoading(false);
    }
  }

  useEffect(() => {
    if (query) {
      getSearchResults(query);
    }
  }, [query]);

  return (
    <>
      {loading ? (
        <div className="vh-100 d-flex justify-content-center align-items-center">
          <i className="fas fa-spinner fa-spin fa-5x text-white"></i>
        </div>
      ) : (
        <div className='container'>
          <h2 className='text-center my-4'>Search Results for: "{query}"</h2>
          <div className="row">
            {results.length > 0 ? (
              results.map((item, index) => <MediaInfo key={index} inf={item} />)
            ) : (
              <h3 className='text-center text-white'>No results found.</h3>
            )}
          </div>
        </div>
      )}
    </>
  );
}
```

# src\Components\TvShows\TvShows.jsx

```jsx
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import axios from 'axios'
import React, { useContext, useEffect } from 'react'
import { GeneralContext } from '../Context/Context';
import MediaInfo from '../MediaInfo/MediaInfo';
import { Helmet } from 'react-helmet';

export default function TvShows() {
let{movies,tv,people,setmovies,setTv,setPeople}=useContext(GeneralContext);


async function getDataType(mediaType,callback) {
  let {data}=await axios.get(`https://api.themoviedb.org/3/trending/${mediaType}/week?api_key=4806554adfdd4433fec9e969ce6fa83a`)
  callback(data.results);
  console.log(data.results);
}
useEffect(()=>{
  getDataType('tv',setTv);
},[])


  return <>
         <Helmet>
                <meta charSet="utf-8" />
                <title>Tv_shows</title>
                <link rel="canonical" href="http://mysite.com/example" />
            </Helmet>

  <div className="row py-5">
    <div className=' col-md-4 d-flex align-items-center'>
      <div className=''>
        <div className='border w-25 mb-3'> </div>
      <div><h2 className='h3'>Trending <br/> tv-shows<br/> to watch now</h2></div>
      <p className='  py-2 below'> tv-shows to be watched righ now </p>
      <div className='border  w-100 mt-3'> </div>
        
      </div>


    </div>
      {tv.map((inf,index)=><MediaInfo key={index} inf={inf}/>)}
  
    
  </div>
  

  
  
  </>
}

```

# src\index.css

```css
@import url('https://fonts.googleapis.com/css2?family=Alan+Sans:wght@500&display=swap');

:root{
  --bg-color:#131722;
 font-family: "Alan Sans", sans-serif;
   --light-backgroundcolor:#24baef;
  --font-color:#fae3e3;
  --belowcolor:rgb(72, 67, 67);
}
body{
background: #E3B505;
background: linear-gradient(192deg,rgba(227, 181, 5, 1) 7%, rgba(149, 25, 12, 1) 70%);
  font-family:var(--main-font);
  color:var(--font-color)
}
a{
  color:var(--font-color);
  font-weight: bold;

  text-decoration: none ;
}

.my-input{
  background-color: white;
  border:solid 1px #a8a8a83d;
  color: #fff;
}
.pointer{
  cursor: pointer;
}
.border{
  height: 1px;
  background-color: #a8a8a83d ;
}
.vote{
  background-color: var(--light-backgroundcolor);
    border-radius: 4px;

  display: inline-block;
}

.offline{
  background-color: var(--light-backgroundcolor);
  box-shadow: 10px 10px 10px #ccc;
  padding:20px;
  position: fixed;
  left: 50px;
 top: 50px;
  z-index: 99999;
}
.below{
  color: var(--belowcolor);
}
.span1{
  color: white;
  font-weight: bold;
}
.span2{
    font-weight: 1000;

}
/* Other CSS rules... */

.search-bar .form-control {
  background-color: transparent;
  border: 1px solid rgba(255, 255, 255, 0.5);
  color: white;
  margin-right: 15px;
}
.search-bar .form-control::placeholder {
  color: rgba(255, 255, 255, 0.7);
}
.search-bar .form-control:focus {
  background-color: transparent;
  color: white;
  box-shadow: none;
}
.btn{
 background-color:  #a0ced9;
}
```

# src\index.js

```js
/* eslint-disable no-unused-vars */
import { BrowserRouter } from 'react-router-dom';
import ReactDOM from 'react-dom/client';
import App from './App';
import reportWebVitals from './reportWebVitals';
import "bootstrap/dist/css/bootstrap.min.css";
import"@fortawesome/fontawesome-free/css/all.min.css"
import './index.css';
import GeneralContextProvider from './Components/Context/Context';
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
    <GeneralContextProvider>
    <App/>
    </GeneralContextProvider>
    );
reportWebVitals();


```

# src\logo.svg

This is a file of the type: SVG Image

# src\reportWebVitals.js

```js
const reportWebVitals = onPerfEntry => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      getCLS(onPerfEntry);
      getFID(onPerfEntry);
      getFCP(onPerfEntry);
      getLCP(onPerfEntry);
      getTTFB(onPerfEntry);
    });
  }
};

export default reportWebVitals;

```

# src\setupTests.js

```js
// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

```

