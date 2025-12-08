import { JSX, useState, Dispatch, SetStateAction, useEffect, useEffectEvent } from "react";
import Image from "next/image";
import { NextIcon } from "./carousel";
import { imgClassesLinked, LinkedList } from "../linked-list";

interface ILightboxProps {
    imgNumInitial: number,
    showLightbox: boolean
    setShowLightBox: Dispatch<SetStateAction<boolean>> 
}

export const Lightbox = ({ imgNumInitial, showLightbox, setShowLightBox }: ILightboxProps):JSX.Element => {
    //~sme to carousel code
    const [prod1ImgClass, setProd1ImgClass] = useState(imgClassesLinked)
    const prod1ImgClassData = prod1ImgClass?.data
    const prod4ImgClassData = prod1ImgClass?.next?.data
    const prod3ImgClassData = prod1ImgClass?.next?.next?.data
    const prod2ImgClassData = prod1ImgClass?.next?.next?.next?.data
    
    const imgClick = (imgNum: number): void => {
        setProd1ImgClass(prevClass => {
            let prevClassCopy: LinkedList<string> | null = new LinkedList(prevClass!.data, prevClass?.next, prevClass?.prev)
            const imgClasses = (i: LinkedList<string> | null) => {
                const classLists = [
                    i?.data,
                    i?.next?.next?.next?.data,
                    i?.next?.next?.data,
                    i?.next?.data,
                ]
                return classLists[imgNum]
            }
            let b = 0
            while (imgClasses(prevClassCopy) !== "translate-x-0") {
                b++
                if (b === 10) break
                console.log(prevClassCopy?.next)
                prevClassCopy = prevClassCopy!.next
            }
            return prevClassCopy
        })        
    }

    const onShow = useEffectEvent(() => imgClick(imgNumInitial))

    useEffect(()=>{
        if (showLightbox) {
            onShow()
        }
    },[showLightbox])

    return (
        <div 
            className={`transition transition-discrete duration-400 ${showLightbox ? "hidden md:flex opacity-100 " : "hidden opacity-0 "} starting:opacity-0 h-dvh w-full fixed z-20 top-0 left-0 bg-black/75 justify-center items-center`}
            onClick={() => setShowLightBox(false)}
        >
            <div className="flex flex-col justify-center h-full relative">
                <div className="flex justify-end mb-1 lg:mb-4">
                    <button
                        title="closeLightboxBtn"
                        className="cursor-pointer p-1"
                    >
                        <CloseIcon/>
                    </button>
                </div>
                <div className="aspect-square h-[70%] lg:h-3/5 relative overflow-hidden rounded-2xl">
                    <div className={`w-full h-full`}>
                        <Image onClick={(e) => e.stopPropagation()} src={"/image-product-1.jpg"} alt={"prod1Lightbox"} width={3000} height={3000} className={`object-cover w-full h-full absolute top-0 left-0 duration-300 transition-transform md:transition-none ${prod1ImgClassData}`}/>
                        <Image onClick={(e) => e.stopPropagation()} src={"/image-product-4.jpg"} alt={"prod4Lightbox"} width={3000} height={3000} className={`object-cover w-full h-full absolute top-0 left-0 duration-300 transition-transform md:transition-none ${prod4ImgClassData}`}/>
                        <Image onClick={(e) => e.stopPropagation()} src={"/image-product-3.jpg"} alt={"prod3Lightbox"} width={3000} height={3000} className={`object-cover w-full h-full absolute top-0 left-0 duration-300 transition-transform md:transition-none ${prod3ImgClassData}`}/>
                        <Image onClick={(e) => e.stopPropagation()} src={"/image-product-2.jpg"} alt={"prod2Lightbox"} width={3000} height={3000} className={`object-cover w-full h-full absolute top-0 left-0 duration-300 transition-transform md:transition-none ${prod2ImgClassData}`}/>
                    </div>                    
                </div>
                <button
                    title="prevBtn"
                    className="z-30 absolute top-1/2 -translate-y-full -left-5 rotate-180 rounded-full size-8 xl:size-12 bg-white flex justify-center items-center cursor-pointer"
                    onClick={(e) => {
                        e.stopPropagation()
                        setProd1ImgClass(prevClass => prevClass!.prev)
                    }}
                >
                    <NextIcon/>
                </button>
                <button 
                    title="nextBtn"
                    className="z-30 absolute top-1/2 -translate-y-full -right-5 rounded-full size-8 xl:size-12 bg-white flex justify-center items-center cursor-pointer"
                    onClick={(e) => {
                        e.stopPropagation()
                        setProd1ImgClass(prevClass => prevClass!.next)
                    }}
                >
                    <NextIcon/>
                </button>
                <div className="flex justify-between max-w-lg mx-auto w-full mt-5 lg:mt-12">
                    <button
                        title="prod1BtnLightbox"
                        onClick={(e) => {
                            e.stopPropagation()
                            imgClick(0)
                        }}
                        className={`relative z-10 rounded-xl cursor-pointer transition-colors duration-300 hover:bg-white/40 ${prod1ImgClassData === "translate-x-0" ? "bg-white/60" : ""}`}
                    >
                        <Image src={"/image-product-1-thumbnail.jpg"} alt={"prod1Thumb"} width={300} height={300} className={`object-cover size-14 lg:size-19 xl:size-22 rounded-xl z-5 mix-blend-color ${prod1ImgClassData === "translate-x-0" ? "ring-orange ring-3" : ""}`}/>
                    </button>
                    <button
                        title="prod2BtnLightbox"
                        onClick={(e) => {
                            e.stopPropagation()
                            imgClick(1)                            
                        }}
                        className={`relative z-10 rounded-xl cursor-pointer transition-colors duration-300 hover:bg-white/40 ${prod2ImgClassData === "translate-x-0" ? "bg-white/60" : ""}`}
                    >
                        <Image src={"/image-product-2-thumbnail.jpg"} alt={"prod2Thumb"} width={300} height={300} className={`object-cover size-14 lg:size-19 xl:size-22 rounded-xl z-5 mix-blend-color ${prod2ImgClassData === "translate-x-0" ? "ring-orange ring-3" : ""}`}/>
                    </button>
                    <button
                        title="prod3BtnLightbox"
                        onClick={(e) => {
                            e.stopPropagation()
                            imgClick(2)                            
                        }}
                        className={`relative z-10 rounded-xl cursor-pointer transition-colors duration-300 hover:bg-white/40 ${prod3ImgClassData === "translate-x-0" ? "bg-white/60" : ""}`}
                    >
                        <Image src={"/image-product-3-thumbnail.jpg"} alt={"prod3Thumb"} width={300} height={300} className={`object-cover size-14 lg:size-19 xl:size-22 rounded-xl z-5 mix-blend-color ${prod3ImgClassData === "translate-x-0" ? "ring-orange ring-3" : ""}`}/>
                    </button>
                    <button
                        title="prod4BtnLightbox"
                        onClick={(e) => {
                            e.stopPropagation()                            
                            imgClick(3)                            
                        }}
                        className={`relative z-10 rounded-xl cursor-pointer transition-colors duration-300 hover:bg-white/40 ${prod4ImgClassData === "translate-x-0" ? "bg-white/60" : ""}`}
                    >
                        <Image src={"/image-product-4-thumbnail.jpg"} alt={"prod4Thumb"} width={300} height={300} className={`object-cover size-14 lg:size-19 xl:size-22 rounded-xl z-5 mix-blend-color ${prod4ImgClassData === "translate-x-0" ? "ring-orange ring-3" : ""}`}/>
                    </button>
                </div>
            </div>
        </div>
    )
}

const CloseIcon = () =>
<svg className="text-white transition-colors duration-300 hover:text-orange size-4 lg:size-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3.5} stroke="currentColor">
  <path strokeLinecap="square" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
</svg>
