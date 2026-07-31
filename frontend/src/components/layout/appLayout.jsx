import Navbar from '../Navbar'
import Sidebar from './sideBar'

import React from 'react'

const appLayout = ({children}) => {
  return (
    <div className='min-h-screen'>
        <Navbar/>

        <div className='flex'>
            <Sidebar/>

            <main className='flex-1'>
                {children}
            </main>

        </div>
    </div>
  )
}

export default appLayout