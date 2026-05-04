
import Link from "next/link";
import { NavLinkProps } from "../types/index";

export default function NavLink( {href, children, activeState, type}:NavLinkProps ){

    return(
        // <li>
          <Link 
            className={`uppercase font-semibold text-nowrap p-2 hover:text-[#F77429] ${activeState ? `text-[#F77429] ${type=="header"?"border-b border-[#F77429]":""}` : "text-[#606060]"} text-[14px] tracking-wide`}
            href={href}
            >{children}</Link>
        // </li>
    )
}