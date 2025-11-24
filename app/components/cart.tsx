import { Dispatch, JSX, SetStateAction, useEffect } from "react";
import Image from "next/image";

interface ICartProps {
    numOfItems: number,
    showCart: boolean,
    setNumOfItems: Dispatch<SetStateAction<number>>
    setShowCart: Dispatch<SetStateAction<boolean>>
}

export const Cart = ({ numOfItems, showCart, setNumOfItems, setShowCart }: ICartProps):JSX.Element => {
    const totalPrice = numOfItems * 125
    
    useEffect(() => {
        const unShowCart = () => setShowCart(false)

        window.addEventListener("click",unShowCart)

        return () => window.removeEventListener("click", unShowCart)
    },  [setShowCart])    

    return (
        <div 
            className={`transition transition-discrete duration-400 ${showCart ? "block opacity-100 " : "hidden opacity-0 "} starting:opacity-0 rounded-xl bg-white drop-shadow-2xl flex flex-col absolute top-2 w-[95%] left-1/2 -translate-x-1/2 md:left-full md:-translate-x-full xl:-translate-x-68 md:-top-6 md:w-90`}
            onClick={(e) => e.stopPropagation()}
        >
            <div className="text-left px-5.5 font-bold pt-5 pb-6">
                Cart
            </div>
            <div className="bg-grayish-blue h-[.06] w-full md:h-[0.6]"></div>
            <div className={`px-5.5 flex flex-col ${numOfItems === 0 ? "flex justify-center items-center" : "pt-7 pb-9"} items-center text-dark-grayish-blue h-50`}>
                {numOfItems === 0 ? 
                <p className="font-bold">
                    Your cart is empty. 
                </p> 
                        : 
                <>
                    <div className="flex items-center w-full">
                        <Image alt="prod1Thumb" src={"/image-product-1-thumbnail.jpg"} width={120} height={120} className="size-12 rounded-md mr-4" />
                        <div className="flex flex-col tracking">
                            Fall Limited Edition Sneakers
                            <div>$125.00 x {numOfItems}<span className="font-bold text-black ml-1.5">${totalPrice}.00</span></div>
                        </div>
                        <div className="grow">
                            <button 
                                title="deleteBtn"
                                className="justify-self-end flex h-8 w-8 justify-center items-center cursor-pointer"
                                onClick={() => setNumOfItems(prevNum => prevNum - 1)}
                            >
                                <DeleteIcon/>
                            </button>
                        </div>
                    </div>
                    <button className="bg-orange mt-7 py-4 font-bold text-center rounded-xl text-black w-full cursor-pointer">
                        Checkout
                    </button>
                </>}
            </div>
        </div>
    )
}

const DeleteIcon = () => 
<svg className="text-grayish-blue" width="14" height="16" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" fill="currentColor">
    <defs>
        <path d="M0 2.625V1.75C0 1.334.334 1 .75 1h3.5l.294-.584A.741.741 0 0 1 5.213 0h3.571a.75.75 0 0 1 .672.416L9.75 1h3.5c.416 0 .75.334.75.75v.875a.376.376 0 0 1-.375.375H.375A.376.376 0 0 1 0 2.625Zm13 1.75V14.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 1 14.5V4.375C1 4.169 1.169 4 1.375 4h11.25c.206 0 .375.169.375.375ZM4.5 6.5c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Zm3 0c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Zm3 0c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Z" id="a"/>
    </defs>
    <use fill="currentColor" fillRule="nonzero" xlinkHref="#a"/>
</svg>