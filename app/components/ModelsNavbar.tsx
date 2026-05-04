'use client'
import { Category } from '@/app/types'
import { usePathname } from 'next/navigation'
import { getAllCategories } from '@/app/lib/categories'
import NavLink from './NavLink'



export default function ModelsNavbar(){
    const categories = getAllCategories()
    const pathname = usePathname()
    const activePath = pathname.split('/').pop()
    
    return (
    <nav className='flex p-0 gap-5 overflow-x-scroll md:flex-col md:w-60 md:justify-center shrink-0 md:p-5 '>
        <NavLink
            href="/models"
            // className={`whitespace-nowrap ${activePath === "models" ? "text-[#F77429]":"text-[#606060]"} font-medium uppercase`}
            activeState={activePath === "models"}
            >All</NavLink>
        {categories.map((category:Category)=>(
        <NavLink 
            // className={`whitespace-nowrap ${activePath === category.slug? "text-[#F77429]":"text-[#606060]"} font-medium uppercase`}
            key={category.slug} 
            href={`/models/categories/${category.slug}`}
            activeState={activePath === category.slug}
            >
            <span>
                {category.displayName}
            </span>
        </NavLink>
        ))
        }
    </nav>
    )
}