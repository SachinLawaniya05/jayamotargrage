import React from 'react'
import { Outlet } from 'react-router-dom'
import useTitle from '../hooks/useTitle'
import Footer from '../Pages/Shared/Footer/Footer'
import Header from '../Pages/Shared/Header/Header'

const Main = () => {
  useTitle('Home')
  return (
    <div className='app-shell'>
      <Header />
      <main className='app-main'>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Main
