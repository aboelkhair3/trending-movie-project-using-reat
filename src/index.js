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

