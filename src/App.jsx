import React from 'react'
import { Route, Routes } from 'react-router-dom'
import RootLayout from './components/layout/RootLayout'
import Home from './components/pages/Home'
import Shop from './components/pages/Shop'
import Journal from './components/pages/Journal'
import Lookbook from './components/pages/Lookbook'
import Collection from './components/pages/Collection'

const App = () => {
  return (
    <>
      <Routes>
        <Route element={<RootLayout/>}>
          <Route path='/' element={<Home/>}/>
          <Route path='shop' element={<Shop/>}/>
          <Route path='journal' element={<Journal/>}/>
          <Route path='lookbook' element={<Lookbook/>}/>
          <Route path='collection' element={<Collection/>}/>
        </Route>
      </Routes>
    </>
  )
}

export default App
