import { Dispatch, JSX, SetStateAction } from "react";
import Image from "next/image";

interface ICarouselProps {
    imgNum: number,
    setImgNum: Dispatch<SetStateAction<number>> 
    setShowLightBox: Dispatch<SetStateAction<boolean>> 
}

export const Carousel = ({ imgNum, setImgNum, setShowLightBox }: ICarouselProps):JSX.Element => {
    const productImageContainerClassNames = ["", "-translate-x-full", "-translate-x-[200%]", "-translate-x-[300%]"]

    return (
        <div className="flex flex-col gap-9">
            <div className="aspect-1200/920 relative overflow-hidden md:aspect-square md:rounded-2xl">
                <div className={`w-full h-full transition-transform duration-300 ${productImageContainerClassNames[imgNum]} `}>
                    <Image src={"/image-product-1.jpg"} alt={"prod1"} width={3000} height={3000} className="object-cover w-full h-full absolute left-0 top-0"/>
                    <Image src={"/image-product-2.jpg"} alt={"prod2"} width={3000} height={3000} className="object-cover w-full h-full absolute left-full top-0"/>
                    <Image src={"/image-product-3.jpg"} alt={"prod3"} width={3000} height={3000} className="object-cover w-full h-full absolute left-[200%] top-0"/>
                    <Image src={"/image-product-4.jpg"} alt={"prod4"} width={3000} height={3000} className="object-cover w-full h-full absolute left-[300%] top-0"/>
                </div>
                <button 
                    title="prevBtn"
                    className="absolute top-1/2 -translate-y-1/2 left-4 rotate-180 rounded-full size-10 bg-white flex justify-center items-center md:hidden"
                    disabled={imgNum === 0}
                    onClick={() => setImgNum(prevNum => prevNum - 1)}
                >
                    <NextIcon/>
                </button>
                <button 
                    title="nextBtn"
                    className="absolute top-1/2 -translate-y-1/2 right-4 rounded-full size-10 bg-white flex justify-center items-center md:hidden"
                    onClick={() => setImgNum(prevNum => (prevNum + 1) % 4)}
                >
                    <NextIcon/>
                </button>
            </div>
            <div className="hidden md:flex justify-between">
                <button
                    title="prod1Btn"
                    onClick={() => setImgNum(0)}
                    onDoubleClick={() => setShowLightBox(true)}
                    className={`relative z-10 rounded-xl cursor-pointer transition-colors duration-300 hover:bg-white/40 ${imgNum===0 ? "bg-white/60" : ""}`}
                    >
                    <Image src={"/image-product-1-thumbnail.jpg"} alt={"prod1Thumb"} width={300} height={300} className={`object-cover size-19 lg:size-22 xl:size-26 rounded-xl z-5 mix-blend-color ${imgNum===0 ? "ring-orange ring-3" : ""}`}/>
                </button>
                <button
                    title="prod2Btn"
                    onClick={() => setImgNum(1)}
                    onDoubleClick={() => setShowLightBox(true)}
                    className={`relative z-10 rounded-xl cursor-pointer transition-colors duration-300 hover:bg-white/40 ${imgNum===1 ? "bg-white/60" : ""}`}
                    >
                    <Image src={"/image-product-2-thumbnail.jpg"} alt={"prod2Thumb"} width={300} height={300} className={`object-cover size-19 lg:size-22 xl:size-26 rounded-xl z-5 mix-blend-color ${imgNum===1 ? "ring-orange ring-3" : ""}`}/>
                </button>
                <button
                    title="prod3Btn"
                    onClick={() => setImgNum(2)}
                    onDoubleClick={() => setShowLightBox(true)}
                    className={`relative z-10 rounded-xl cursor-pointer transition-colors duration-300 hover:bg-white/40 ${imgNum===2 ? "bg-white/60" : ""}`}
                    >
                    <Image src={"/image-product-3-thumbnail.jpg"} alt={"prod3Thumb"} width={300} height={300} className={`object-cover size-19 lg:size-22 xl:size-26 rounded-xl z-5 mix-blend-color ${imgNum===2 ? "ring-orange ring-3" : ""}`}/>
                </button>
                <button
                    title="prod4Btn"
                    onClick={() => setImgNum(3)}
                    onDoubleClick={() => setShowLightBox(true)}
                    className={`relative z-10 rounded-xl cursor-pointer transition-colors duration-300 hover:bg-white/40 ${imgNum===3 ? "bg-white/60" : ""}`}
                    >
                    <Image src={"/image-product-4-thumbnail.jpg"} alt={"prod4Thumb"} width={300} height={300} className={`object-cover size-19 lg:size-22 xl:size-26 rounded-xl z-5 mix-blend-color ${imgNum===3 ? "ring-orange ring-3" : ""}`}/>
                </button>
            </div>
        </div>
    )
}


export const NextIcon = () => 
 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={4.5} stroke="currentColor" className="size-4 md:stroke-2 xl:stroke-2.5 xl:size-5 md:hover:text-orange transition duration-300">
  <path strokeLinecap="square" strokeLinejoin="inherit" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
</svg>
