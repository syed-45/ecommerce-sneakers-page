import { JSX, useState, Dispatch, SetStateAction } from "react";
import { Carousel } from "./carousel";
import { ProductInfoAndAddToCart } from "./product-info-&-add-to-cart";
import { Cart } from "./cart";

interface IMainProps {
    showCart: boolean
    setShowCart: Dispatch<SetStateAction<boolean>>
}

export const Main = ({showCart, setShowCart}: IMainProps):JSX.Element => {
    const [numOfItemsInCart, setNumOfItemsInCart] = useState(0)

    return (
        <main className="h-full flex flex-col relative">
            <Carousel/>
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
