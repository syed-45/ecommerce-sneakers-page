import { JSX, useState } from "react";
import Image from "next/image";

export const Carousel = ():JSX.Element => {
    const [imgNum, setImgNum] = useState(0)
    const productImageContainerClassNames = ["", "-translate-x-full", "-translate-x-[200%]", "-translate-x-[300%]"]

    return (
         <div className="aspect-1200/920 relative overflow-hidden">
            <div className={`w-full h-full transition-transform duration-300 ${productImageContainerClassNames[imgNum]} `}>
                <Image src={"/image-product-1.jpg"} alt={"prod1"} width={300} height={300} className="object-cover w-full h-full absolute left-0 top-0"/>
                <Image src={"/image-product-2.jpg"} alt={"prod2"} width={300} height={300} className="object-cover w-full h-full absolute left-full top-0"/>
                <Image src={"/image-product-3.jpg"} alt={"prod3"} width={300} height={300} className="object-cover w-full h-full absolute left-[200%] top-0"/>
                <Image src={"/image-product-4.jpg"} alt={"prod4"} width={300} height={300} className="object-cover w-full h-full absolute left-[300%] top-0"/>
            </div>
            <button 
                title="prevBtn"
                className="absolute top-1/2 -translate-y-1/2 left-4 rotate-180 rounded-full size-10 bg-white flex justify-center items-center"
                disabled={imgNum === 0}
                onClick={() => setImgNum(prevNum => prevNum - 1)}
            >
                <NextIcon/>
            </button>
            <button 
                title="nextBtn"
                className="absolute top-1/2 -translate-y-1/2 right-4 rounded-full size-10 bg-white flex justify-center items-center"
                onClick={() => setImgNum(prevNum => (prevNum + 1) % 4)}
            >
                <NextIcon/>
            </button>
        </div>
    )
}


const NextIcon = () => 
 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={4.5} stroke="currentColor" className="size-4">
  <path strokeLinecap="square" strokeLinejoin="inherit" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
</svg>
