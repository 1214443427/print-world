import React from 'react'
import HeroImage from "@/public/hero-image.png"
import Image from 'next/image'

function About() {
  return (
    <div className='gap-5 md:p-10 '>
        <div className='flex flex-col md:flex-row justify-center md:items-center md:p-8'>
            {/* <img src={"/hero-image.png"} ></img> */}
            <Image 
                src={HeroImage} 
                alt="hero-image" 
                width={HeroImage.width} 
                height={HeroImage.height}
                className='px-5 aspect-square min-w-0 flex-1'
                />
            <div className='flex flex-col gap-7.5 p-5 font-medium flex-1'>
                <h2 className='text-[14px] uppercase md:text-2xl'>About printforge</h2>
                <h1 className='text-5xl font-bold'>Empowering makers worldwide</h1>
                <p className='text-2xl '>Founded in 2023, PrintForge has quickly become the go-to platform for 3D printing enthusiasts, makers, and professional designers to share and discover amazing STL files for 3D printing.</p>
                <p className='text-2xl '>Our mission is to foster a vibrant community where creativity meets technology, enabling anyone to bring their ideas to life through 3D printing.</p>
            </div>
        </div>
        <div>
            <div className='border-y border-gray-200 flex flex-col md:flex-row justify-center md:items-start'>
                <div className='p-5 flex flex-col gap-5'>
                    <span className='flex gap-1'>
                        <svg 
                            className='h-8'
                            width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4 22L16 29L28 22" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M4 16L16 23L28 16" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M4 10L16 17L28 10L16 3L4 10Z" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <h1 className='font-bold text-2xl'>100K+ Models</h1>
                    </span>
                    <p className='text-[20px]'>
                        Access our vast library of community-created 3D models, from practical tools to artistic creations.
                    </p>
                </div>
                <div className='p-5 flex flex-col gap-5'>
                    <span className='flex gap-1'>
                        <svg
                        width={32}
                        height={32}
                        viewBox="0 0 32 32"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        >
                        <path
                            d="M16 28C22.6274 28 28 22.6274 28 16C28 9.37258 22.6274 4 16 4C9.37258 4 4 9.37258 4 16C4 22.6274 9.37258 28 16 28Z"
                            stroke="black"
                            strokeWidth={2}
                            strokeMiterlimit={10}
                        />
                        <path
                            d="M4 16H28"
                            stroke="black"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M16 27.6752C18.7614 27.6752 21 22.4481 21 16.0002C21 9.55227 18.7614 4.3252 16 4.3252C13.2386 4.3252 11 9.55227 11 16.0002C11 22.4481 13.2386 27.6752 16 27.6752Z"
                            stroke="black"
                            strokeWidth={2}
                            strokeMiterlimit={10}
                        />
                        </svg>
                        <h1 className='font-bold text-2xl'>Active Community</h1>
                    </span>
                    <p className='text-[20px]'>
                        Join thousands of makers who share tips, provide feedback, and collaborate on projects.                    
                    </p>
                </div>
                <div className='p-5 flex flex-col gap-5'>
                    <span className='flex gap-1'>
                        <svg
                        width={32}
                        height={32}
                        viewBox="0 0 32 32"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        >
                        <path
                            d="M5 27V6"
                            stroke="black"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M5 21.0001C13 15.0001 19 27.0001 27 21.0001V6.00012C19 12.0001 13 0.000117183 5 6.00012"
                            stroke="black"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        </svg>
                        <h1 className='font-bold text-2xl'>Free to Use</h1>
                    </span>
                    <p className='text-[20px]'>
                        Most models are free to download, with optional premium features for power users.                    
                    </p>
                </div>
            </div>
            <div className='p-5 flex flex-col gap-5 max-w-200 mx-auto'>
                <h1 className='font-bold text-[40px]'>Our Vision</h1>
                <p className='text-[20px]'>
                    At PrintForge, we believe that 3D printing is revolutionizing the way we create, prototype, and manufacture. Our platform serves as a bridge between designers and makers, enabling the sharing of knowledge and creativity that pushes the boundaries of what's possible with 3D printing.                
                </p>
                <div className='w-61.25 h-[0.5px] bg-black mx-auto my-5'></div>
                <p className='text-[20px]'>Whether you're a hobbyist looking for your next weekend project, an educator seeking teaching materials, or a professional designer wanting to share your creations, PrintForge provides the tools and community to support your journey in 3D printing.</p>
            </div>
        </div>
    </div>
  )
}

export default About