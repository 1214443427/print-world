import React from 'react'
import { Model } from '../types'
import Link from 'next/link'
import ModelCard from './ModelCard'

function ModelsGrid({models}:{models:Model[]}) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:grid-cols-4">
        {models.map((item: Model)=>(
            <Link key={item.id} href={`/models/${item.id}`}>
                <ModelCard {...item}></ModelCard>
            </Link>
        ))}
    </div>
  )
}

export default ModelsGrid