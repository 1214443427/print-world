import ModelsGrid from '@/app/components/ModelsGrid'
import { getCategoryBySlug } from '@/app/lib/categories'
import { getModelByCategory } from '@/app/lib/models'
import { Category } from '@/app/types'
import React from 'react'

async function page( 
  {params}
  :
  {params: Promise<{
    slug: string
  }>}){
    const {slug} = await params
    const {displayName} = getCategoryBySlug(slug)
    const models = await getModelByCategory(slug)
    return (
      <div className='p-5 h-full'>
        <h1 className='hidden text-[32px] font-bold md:block py-5'>{displayName}</h1>
        <ModelsGrid models={models} />
      </div>
  )
}

export default page