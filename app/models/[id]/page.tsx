import Badge from '@/app/components/Badge'
import ModelDetailsLayout from '@/app/components/ModelDetailsLayout'
import { getModelById } from '@/app/lib/models'
import { Model, ModelDetailPageProps } from '@/app/types'
import Image from 'next/image'
import React from 'react'
import { FaRegHeart } from 'react-icons/fa6'

async function ModelDetailsPage({params}: ModelDetailPageProps) {
    const {id} = await params
    const modelData = await getModelById(id)
    const date = new Date(modelData.dateAdded)
    return (
        <div className='px-5 flex flex-col h-full flex-1 md:flex-row md:gap-10 md:items-center'>
            <Image 
                className="w-full min-h-0 aspect-square md:w-3/5 md:self-center" 
                src={modelData.image} 
                alt="Model image" 
                width={300} 
                height={300}
                unoptimized
            />
            <div className='py-5 gap-2.5 flex flex-col text-2xl grow justify-between md:gap-10'>
                <div className='flex gap-2.5 flex-col md:gap-4.5'>
                    <div>
                        <span className="inline-flex items-center text-[#606060] gap-1.5">
                            <FaRegHeart />
                            <span className="">{modelData.likes}</span>
                        </span>
                        <h1 className='text-[32px] font-bold'>{modelData.name}</h1>
                    </div>
                    <Badge category={modelData.category}/>
                    <p className='text-[#1E1E1E] text-2xl'>{modelData.description}</p>
                </div>
                <p className='text-[16px] text-[#1E1E1E]'>Added on {date.toLocaleDateString("en-US")}</p>
            </div>
        </div>
    )
}

// ModelDetailsPage.getLayout = function getLayout(page:LayoutProps) {
//   return <ModelDetailsLayout>{page}</ModelDetailsLayout>
// }

export default ModelDetailsPage