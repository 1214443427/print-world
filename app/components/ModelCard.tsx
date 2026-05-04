import Image from "next/image"
import Badge from "./Badge"
import { FaRegHeart } from "react-icons/fa6"
import cardStyles from "./ModelCards.module.css"
import { Model } from "../types"

function ModelCard({image, name, category, likes}: Model){
    return(
        <div className={`flex flex-col rounded-xl hover:scale-105 ease-in duration-75 ${cardStyles.cardShadow}`}>
            <Image className="rounded-t-xl w-full" src={image} alt={"model image"} width={300} height={300} unoptimized/>
            <div className="flex flex-col overflow-y-scroll rounded-b-xl border border-t-0 border-[#A1A1A1] p-4 gap-2.5 min-h-41 grow">
                <h2 className="font-bold text-[20px]">{name}</h2>
                <Badge category={category}/>
                <span className="inline-flex items-center text-[#606060] gap-1.5">
                    <FaRegHeart />
                    <span className="">{likes}</span>
                </span>
            </div>
        </div>
    )
}

export default ModelCard