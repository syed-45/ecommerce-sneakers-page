import { JSX, useState, Dispatch, SetStateAction } from "react";
import { Carousel } from "./carousel";
import { ProductInfoAndAddToCart } from "./product-info-&-add-to-cart";
import { Cart } from "./cart";
import { Lightbox } from "./lightbox";

interface IMainProps {
    showCart: boolean
    setShowCart: Dispatch<SetStateAction<boolean>>
    numOfItemsInCart: number
    setNumOfItemsInCart: Dispatch<SetStateAction<number>>
}

export const Main = ({showCart, setShowCart, numOfItemsInCart, setNumOfItemsInCart}: IMainProps):JSX.Element => {
    const [showLightbox, setShowLightBox] = useState(false)
    const [imgNum, setImgNum] = useState(0)

    return (
        <main className="h-full flex flex-col relative md:grid md:grid-cols-2 md:gap-10 md:pt-10 lg:gap-32 lg:pt-27 lg:pb-25 lg:px-10">
            <Carousel
                imgNum={imgNum}
                setImgNum={setImgNum}
                setShowLightBox={setShowLightBox}
            />
            <Lightbox
                showLightbox={showLightbox}
                setShowLightBox={setShowLightBox}
                imgNumInitial={imgNum}
            />
            <Cart 
                numOfItems={numOfItemsInCart}
                setNumOfItems={setNumOfItemsInCart}
                showCart={showCart}
                setShowCart={setShowCart} 
            />
            <ProductInfoAndAddToCart 
                setNumOfItemsInCart={setNumOfItemsInCart}
                setShowCart={setShowCart} 
            />
        </main>
    )
}
