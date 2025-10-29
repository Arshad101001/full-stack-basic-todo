import React from 'react'
import Home from './components/Home'
import Login from './components/Login'
import Signup from './components/Signup'
import { Navigate, Route, Routes } from 'react-router-dom'
import PageNotFound from './components/PageNotFound'
import { Toaster } from 'react-hot-toast'; 

function App() {
  const token = localStorage.getItem('jwt')
  return (
    // difining the routes
    <div>
      <Routes>
        {/* checks if token is there in localstorage and render component accordingly */}
        <Route path='/' element={token ? <Home /> : <Navigate to={'/login'} />} /> 
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        {/* if no route mactch then render page not found */}
        <Route path='*' element={<PageNotFound />} />
      </Routes>
      {/* adding Toaster to show alert in better way */}
      <Toaster />
      
    </div>
  )
}

export default App