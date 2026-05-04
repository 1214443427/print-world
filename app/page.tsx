import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col h-dvh items-center md:p-10 max-w-378 justify-evenly sm:flex-row">
      <div className="flex flex-col gap-10 px-5 py-10 max-w-150 items-start md:gap-18.25 md:px-0 md:py-0">
        <div className="flex flex-col gap-10  md:gap-5">
          <p className="hidden uppercase text-base md:block">Your go-to platform for 3D printing files</p>
          <h1 className="text-4xl font-bold md:text-6xl">Discover what’s possible with 3D printing</h1>
          <p className="text-2xl">Join our community of creators and explore a vast library of user-submitted models.</p>
        </div>
        <Link 
          className="uppercase text-[20px] font-semibold text-[#1E1E1E] w-50 h-12 p-1.5 border-2 border-black"
          href={"/models"}
          >Browse models</Link>
      </div>
      <div className="mask-t-from-white md:mask-none max-w-156.75 min-w-full md:min-w-1/2 aspect-square overflow-hidden flex justify-center place-items-center md:overflow-visible">
        <div className=" w-[465px] h-[465px] md:w-156.75 md:h-156.75 bg-[url(/hero-image.png)] bg-center bg-cover md:w-156.75 md:bg-[url(/image.png)] ">

        </div>
        {/* <img src={"/image.png"}>
        </img> */}
      </div>
    </div>
  );
}
