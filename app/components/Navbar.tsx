'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import NavLink from "./NavLink";

export default function Navbar(){
    const pathname = usePathname()
    const activePath = pathname.split('/')[1]
    return(
        <div className="flex gap-10 flex-1 justify-end">
          <NavLink 
            // className={`uppercase font-semibold p-2 ${activePath === "models"? "text-[#F77429] border-b border-[#F77429]" : "text-[#606060]"} text-[14px] tracking-wide`}
            href={"/models"}
            activeState={activePath=="models"}
            type={"header"}
            >3d Models</NavLink>
          <NavLink 
            // className={`uppercase font-semibold p-2 ${activePath === "about"? "text-[#F77429] border-b border-[#F77429]" : "text-[#606060]"} text-[14px] tracking-wide`}
            href="/about"
            activeState={activePath=="about"}
            type={"header"}
            >About</NavLink>
        </div>
    )
}