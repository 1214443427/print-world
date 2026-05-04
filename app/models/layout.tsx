
import { RootLayoutProps } from '@/app/types'
import React from 'react'
import ModelsNavbar from '../components/ModelsNavbar'

function layout({children}:RootLayoutProps) {
    console.log("rendered on the ", typeof window === "undefined"?"Server":"Client")
    return (
    <div className='flex flex-col md:flex-row md:gap-20 min-h-full'>
        <ModelsNavbar />
        {children}
    </div>
  )
}

export default layout