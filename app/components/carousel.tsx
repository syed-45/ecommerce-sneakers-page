import { Dispatch, JSX, SetStateAction, useState } from "react";
import Image from "next/image";
import { imgClassesLinked, LinkedList } from "../linked-list";

interface ICarouselProps {
    imgNum: number,
    setImgNum: Dispatch<SetStateAction<number>> 
    setShowLightBox: Dispatch<SetStateAction<boolean>> 
}


export const Carousel = ({ imgNum, setImgNum, setShowLightBox }: ICarouselProps):JSX.Element => {
    const [prod1ImgClass, setProd1ImgClass] = useState(imgClassesLinked)
    const prod1ImgClassData = prod1ImgClass?.data
    const prod4ImgClassData = prod1ImgClass?.next?.data
    const prod3ImgClassData = prod1ImgClass?.next?.next?.data
    const prod2ImgClassData = prod1ImgClass?.next?.next?.next?.data

    const imgClick = (imgNum: number): void => {
        setImgNum(imgNum)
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
                prevClassCopy = prevClassCopy!.next
            }
            return prevClassCopy
        })        
    }

    return (
        <div className="flex flex-col gap-9">
            <div className="aspect-1200/920 relative overflow-hidden md:aspect-square md:rounded-2xl">
                <div className={`w-full h-full`}>
                    <Image src={"/image-product-1.jpg"} alt={"prod1"} width={3000} height={3000} className={`object-cover w-full h-full absolute top-0 left-0 duration-300 transition-transform md:transition-none ${prod1ImgClassData}`}/>
                    <Image src={"/image-product-4.jpg"} alt={"prod4"} width={3000} height={3000} className={`object-cover w-full h-full absolute top-0 left-0 duration-300 transition-transform md:transition-none ${prod4ImgClassData}`}/>
                    <Image src={"/image-product-3.jpg"} alt={"prod3"} width={3000} height={3000} className={`object-cover w-full h-full absolute top-0 left-0 duration-300 transition-transform md:transition-none ${prod3ImgClassData}`}/>
                    <Image src={"/image-product-2.jpg"} alt={"prod2"} width={3000} height={3000} className={`object-cover w-full h-full absolute top-0 left-0 duration-300 transition-transform md:transition-none ${prod2ImgClassData}`}/>
                </div>
                <button 
                    title="prevBtn"
                    className="absolute top-1/2 -translate-y-1/2 left-4 rotate-180 rounded-full size-10 bg-white flex justify-center items-center md:hidden"
                    onClick={() => setProd1ImgClass(prevClass => prevClass!.prev)}
                >
                    <NextIcon/>
                </button>
                <button 
                    title="nextBtn"
                    className="absolute top-1/2 -translate-y-1/2 right-4 rounded-full size-10 bg-white flex justify-center items-center md:hidden"
                    onClick={() => setProd1ImgClass(prevClass => prevClass!.next)}
                >
                    <NextIcon/>
                </button>
            </div>
            <div className="hidden md:flex justify-between">
                {Array(4).fill(0).map((z, idx) => {
                        return (
                            <ThumbnailBtn
                                key={idx + 1}
                                currentImgNum={imgNum}
                                btnImgNum={idx + 1}
                                imgClick={imgClick}
                                setShowLightBox={setShowLightBox}
                            />
                        )
                    }
                )}
                
            </div>
        </div>
    )
}

interface IThumbnailBtn {
    btnImgNum: number,
    currentImgNum: number,
    imgClick: (imgNum: number) => void
    setShowLightBox: Dispatch<SetStateAction<boolean>> 
}

const ThumbnailBtn = ({btnImgNum, currentImgNum, imgClick, setShowLightBox}: IThumbnailBtn) => {
    return (
        <button
            title={`prod${btnImgNum}Btn`}
            onClick={() => imgClick(btnImgNum - 1)}
            onDoubleClick={() => setShowLightBox(true)}
            className={`relative z-10 rounded-xl cursor-pointer transition-colors duration-300 hover:bg-white/40 ${currentImgNum === btnImgNum - 1 ? "bg-white/60" : ""}`}
        >
            <Image 
                src={`/image-product-${btnImgNum}-thumbnail.jpg`}
                alt={`prod${btnImgNum}Thumb`} width={300} height={300}
                className={`object-cover size-19 lg:size-22 xl:size-26 rounded-xl z-5 mix-blend-color ${currentImgNum === btnImgNum - 1 ? "ring-orange ring-3" : ""}`}/>
        </button>
    )
}


export const NextIcon = () => 
 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={4.5} stroke="currentColor" className="size-4 md:stroke-2 xl:stroke-2.5 xl:size-5 md:hover:text-orange transition duration-300">
  <path strokeLinecap="square" strokeLinejoin="inherit" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
</svg>
