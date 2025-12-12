import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

import { AppContextProvider } from "./context/AppContext";

// bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';

// custom css files
import './assets/css/style.css';
import './assets/css/responsive.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppContextProvider>
      <App />
    </AppContextProvider>
  </StrictMode>
);
