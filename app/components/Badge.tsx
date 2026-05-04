import React from 'react'

function Badge({category}:{category: string}) {
    return (
    <div className="px-2.5 py-1 border border-[#A1A1A1] rounded-full text-[16px] capitalize grow-0 w-fit">{category}</div>    )
}

export default Badge