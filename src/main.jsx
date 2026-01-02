import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import Cart from './pages/Cart.jsx';
import Productdetails from './pages/Productdetails.jsx';
import Wishlist from './pages/Wishlist.jsx';
import Rootlayout from './Rootlayout.jsx';
import { store } from './store.js';
import { Provider } from 'react-redux'
import Singup from './pages/Singup.jsx';
import Login from './pages/Login.jsx';
import Checkout from './pages/Checkout.jsx';
import Account from './pages/Account.jsx';
import Contact from './pages/Contact.jsx';
import Error from './pages/Error.jsx';
import About from "./pages/About.jsx";
 import { ToastContainer } from 'react-toastify';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Rootlayout,
    children: [
       { index: true, Component: Home },
       { path: "/shop", Component: Shop },
       { path: "/cart", Component: Cart },
       { path: "/productdetails/:id", Component: Productdetails },
       { path: "/wishlist" , Component: Wishlist },
       { path: "/Singup" , Component: Singup},
       { path: "/Login" , Component: Login },
       { path: "/Checkout" , Component: Checkout },
       { path: "/Account", Component: Account},
       { path: "/Contact" , Component: Contact },
       { path: "/Error" , Component:Error},
       { path: "/About" , Component:About },
        
    ]
  },

]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ToastContainer />
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
