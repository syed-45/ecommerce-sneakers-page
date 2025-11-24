import { JSX, Dispatch, SetStateAction, useState, MouseEvent } from "react";

interface IProductProps {
    setNumOfItemsInCart: Dispatch<SetStateAction<number>>
    setShowCart: Dispatch<SetStateAction<boolean>>
}

export const ProductInfoAndAddToCart = ({ setNumOfItemsInCart, setShowCart }: IProductProps):JSX.Element => {
    const [numOfItems, setNumOfItems] = useState(0)
    const price = 125
    const priceWithoutDiscount = price * 2

    const handleOnAddToCartClick = (e: MouseEvent<HTMLButtonElement>):void => {
        if (numOfItems === 0) return
        e.stopPropagation()
        setNumOfItemsInCart(prev => prev + numOfItems)
        setNumOfItems(0)
        setShowCart(true)
    }

    return (
        <div className="h-full flex flex-col px-6 mb-25 mt-5 md:px-0 md:mt-13">
            <div className="tracking-widest text-dark-grayish-blue font-bold text-sm">SNEAKER COMPANY</div>
            <h1 className="mt-3 text-3xl font-bold md:text-5xl md:mt-5">Fall Limited Edition Sneakers</h1>
            <p className="text-dark-grayish-blue my-4 md:mt-11 md:leading-6.5">These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they’ll withstand everything the weather can offer.</p>
            <div className="flex justify-between items-center font-bold md:flex-col md:items-start md:gap-3 md:mb-3">
                <div className="text-3xl flex items-center gap-4">
                    ${price}.00
                    <span className="text-lg rounded-lg bg-black text-white text-center py-0.5 px-2.5">50%</span>
                </div>
                <div className="line-through text-dark-grayish-blue text-lg">
                    ${priceWithoutDiscount}.00
                </div>
            </div>
            <div className="flex flex-col gap-4 mt-6 md:grid md:grid-cols-3 md:h-16 ">
                <div className="bg-light-grayish-blue py-2 px-2 flex justify-between items-center rounded-lg font-bold">
                    <button 
                        title="minusCartItemBtn"
                        className="cursor-pointer size-8 flex justify-center items-center"
                        disabled={numOfItems===0}
                        onClick={() => setNumOfItems(prevNum => prevNum - 1)}
                    >
                        <MinusIcon/>
                    </button>
                    {numOfItems}
                    <button 
                        title="plusCartItemBtn"
                        className="cursor-pointer size-8 flex justify-center items-center"
                        onClick={() => setNumOfItems(prevNum => prevNum + 1)}
                    >
                        <PlusIcon/>
                    </button>
                </div>
                <button 
                    onClick={handleOnAddToCartClick}
                    className="rounded-xl bg-orange py-3 flex items-center justify-center cursor-pointer transition-colors duration-300 hover:bg-pale-orange shadow-orange shadow-[0px_20px_60px_-10px] w-full md:col-span-2 md:py-0 md:shadow-none"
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

const MinusIcon = () =>
<svg className="text-orange transition-colors duration-300 hover:text-pale-orange" width="12" height="4" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink">
    <defs>
        <path d="M11.357 3.332A.641.641 0 0 0 12 2.69V.643A.641.641 0 0 0 11.357 0H.643A.641.641 0 0 0 0 .643v2.046c0 .357.287.643.643.643h10.714Z" id="a"/>
    </defs>
    <use fill="currentColor" fillRule="nonzero" xlinkHref="#a"/>
</svg>

const PlusIcon = () =>
<svg className="text-orange transition-colors duration-300 hover:text-pale-orange" width="12" height="12" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink">
    <defs>
        <path d="M12 7.023V4.977a.641.641 0 0 0-.643-.643h-3.69V.643A.641.641 0 0 0 7.022 0H4.977a.641.641 0 0 0-.643.643v3.69H.643A.641.641 0 0 0 0 4.978v2.046c0 .356.287.643.643.643h3.69v3.691c0 .356.288.643.644.643h2.046a.641.641 0 0 0 .643-.643v-3.69h3.691A.641.641 0 0 0 12 7.022Z" id="b"/>
    </defs>
    <use fill="currentColor" fillRule="nonzero" xlinkHref="#b"/>
</svg>