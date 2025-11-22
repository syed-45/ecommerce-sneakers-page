import { JSX, Dispatch, SetStateAction, useState, MouseEvent } from "react";
import Image from "next/image";

interface IProductProps {
    setNumOfItemsInCart: Dispatch<SetStateAction<number>>
    setShowCart: Dispatch<SetStateAction<boolean>>
}

export const ProductInfoAndAddToCart = ({ setNumOfItemsInCart, setShowCart }: IProductProps):JSX.Element => {
    const [numOfItems, setNumOfItems] = useState(0)
    const price = 125
    const priceWithoutDiscount = price * 2

    const handleOnAddToCartClick = (e: MouseEvent<HTMLButtonElement>):void => {
        e.stopPropagation()
        setNumOfItemsInCart(prev => prev + numOfItems)
        setNumOfItems(0)
        setShowCart(true)
    }

    return (
        <div className="h-full flex flex-col px-6 mb-20">
            <div className="pt-5 pb-5">
                <div className="tracking-widest text-dark-grayish-blue font-bold text-sm">SNEAKER COMPANY</div>
                <h1 className="mt-3 text-3xl font-bold">Fall Limited Edition Sneakers</h1>
                <p className="text-dark-grayish-blue my-4">These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they’ll withstand everything the weather can offer.</p>
                <div className="flex justify-between items-center font-bold">
                    <div className="text-3xl flex items-center gap-4">
                        ${price}.00
                        <span className="text-lg rounded-lg bg-black text-white text-center py-0.5 px-2.5">50%</span>
                    </div>
                    <div className="line-through text-dark-grayish-blue text-lg">
                        ${priceWithoutDiscount}.00
                    </div>
                </div>
                <div className="bg-light-grayish-blue mt-6 py-2 px-2 flex justify-between items-center rounded-lg font-bold">
                    <button 
                        title="minusCartItemBtn"
                        className="cursor-pointer size-8 flex justify-center items-center"
                        disabled={numOfItems===0}
                        onClick={() => setNumOfItems(prevNum => prevNum - 1)}
                    >
                        <Image src={"/icon-minus.svg"} alt="minusCartItem" width={12} height={3} unoptimized />
                    </button>
                    {numOfItems}
                    <button 
                        title="plusCartItemBtn"
                        className="cursor-pointer size-8 flex justify-center items-center"
                        onClick={() => setNumOfItems(prevNum => prevNum + 1)}
                    >
                        <Image src={"/icon-plus.svg"} alt="plusCartItem" width={12} height={12} unoptimized />
                    </button>
                </div>
                <button 
                    onClick={handleOnAddToCartClick}
                    className="rounded-lg bg-orange py-3 mt-4 flex items-center justify-center cursor-pointer shadow-orange shadow-[0px_20px_60px_-10px] w-full"
                >
                    <CartIcon/>
                    <div className="font-bold ml-3">Add to cart</div>
                </button>
            </div>           
        </div>
    )
}


const CartIcon = () => 
<svg className={`text-black transition duration-350 size-7 mt-2`} width="22" height="20" xmlns="http://www.w3.org/2000/svg">
    <path 
        d="M20.925 3.641H3.863L3.61.816A.896.896 0 0 0 2.717 0H.897a.896.896 0 1 0 0 1.792h1l1.031 11.483c.073.828.52 1.726 1.291 2.336C2.83 17.385 4.099 20 6.359 20c1.875 0 3.197-1.87 2.554-3.642h4.905c-.642 1.77.677 3.642 2.555 3.642a2.72 2.72 0 0 0 2.717-2.717 2.72 2.72 0 0 0-2.717-2.717H6.365c-.681 0-1.274-.41-1.53-1.009l14.321-.842a.896.896 0 0 0 .817-.677l1.821-7.283a.897.897 0 0 0-.87-1.114ZM6.358 18.208a.926.926 0 0 1 0-1.85.926.926 0 0 1 0 1.85Zm10.015 0a.926.926 0 0 1 0-1.85.926.926 0 0 1 0 1.85Zm2.021-7.243-13.8.81-.57-6.341h15.753l-1.383 5.53Z" 
        fill="currentColor" 
        fillRule="nonzero"
    />
</svg>
