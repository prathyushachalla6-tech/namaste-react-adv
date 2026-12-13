import React,{lazy,Suspense} from 'react'
import ReactDOM from 'react-dom/client'
import Header from './components/Header'
import Body from './components/Body'
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router'
//import About from './components/About'
import Contact from './components/Contact'
import Error from './components/Error'
import Cart from './components/Cart'
import RestaturantMenu from './components/RestaurantMenu';
import {Provider} from 'react-redux'
import appStore from './utils/appStore'


//Chunking
//Code Splitting
//Dynamic Bundling
//lazy loading
// on demand loading
// dynamic import

const Grocery = lazy(()=> import("./components/Grocery"))
const About = lazy(()=>import("./components/About"))
const AppLayout = () => {
  return (
    <Provider store={appStore}>
      <div className='app'>
        <Header />
        <Outlet />
      </div>
    </Provider>
  )
}

const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        path: '/',
        element: <Body />
      },
      {
        path: '/about',
        element: <About />
      },
      {
        path: '/contact',
        element: <Contact />
      },
      {
        path: '/grocery',
        element:<Suspense fallback ={<h1>Loading...</h1>}><Grocery /></Suspense> ,
      },
      {
        path: '/restaurants/:resId',
        element: <RestaturantMenu />
      },
      {
        path: '/cart',
        element: <Cart/>
      }
      
    ],
    errorElement: <Error />
  }
])
const root = ReactDOM.createRoot(document.getElementById('root'))

root.render(<RouterProvider router={appRouter} />)
