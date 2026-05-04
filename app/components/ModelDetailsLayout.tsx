import React from 'react'
import { RootLayoutProps } from '../types'

function ModelDetailsLayout({children}: RootLayoutProps) {
    return (
        <div>
            <div>BACK TO OVERVIEW</div>
            {children}
        </div>
    )
}

export default ModelDetailsLayout