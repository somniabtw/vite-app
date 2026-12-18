import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { ToastContainer, Bounce } from "react-toastify";

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';

import './main.scss';

import StoreLayout from './containers/layouts/Store/StoreLayout.jsx';
import StoreNavbar from './components/StoreNavbar/StoreNavbar.jsx';
import StoreFooter from './components/StoreFooter/StoreFooter.jsx';
import StoreOffcanvas from './components/StoreOffcanvas/StoreOffcanvas.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <BrowserRouter>
          {/* <AppLayout /> */}
          <StoreNavbar />
          <StoreOffcanvas />
          <StoreLayout />
          <StoreFooter />
          <ToastContainer
              position="top-right"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick={false}
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
              transition={Bounce}
          />
      </BrowserRouter>
  </StrictMode>,
)
