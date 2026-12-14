import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './main.scss'
// import App from './containers/layouts/App/App.jsx'
import Store from './containers/layouts/Store/Store.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
      {/* <App /> */}
      <Store />
  </StrictMode>,
)
