import { JSX, Dispatch, SetStateAction } from "react";
import Image from "next/image";
import Link from "next/link";

interface IHeaderProps {
    setIsMenuOpen: Dispatch<SetStateAction<boolean>> 
    showCart: boolean
    setShowCart: Dispatch<SetStateAction<boolean>> 
    numOfItemsInCart: number
}

export const Header = ({setIsMenuOpen, setShowCart, showCart, numOfItemsInCart}: IHeaderProps):JSX.Element => {
    return (
        <>        
            <header className="grid grid-cols-3 py-7 px-6 md:mx-auto md:w-full md:py-0 md:px-0 md:h-32">
                <div className="col-span-2 flex items-center gap-5">
                    <button
                        title="menuIcon"
                        className="relative size-5 cursor-pointer md:hidden"
                        onClick={() => setIsMenuOpen(prev => !prev)}
                    >
                        <Image src={"/icon-menu.svg"} alt="menuIcon" fill unoptimized />
                    </button>
                    <div className="relative min-w-38 min-h-6">
                        <Image src={"/logo.svg"} alt="logo" fill unoptimized />
                    </div>
                    <nav className="hidden md:flex justify-around max-w-lg min-w-sm w-full text-dark-grayish-blue">
                        <Link href="/" className="underline underline-offset-52 decoration-transparent decoration-6 hover:decoration-orange transition duration-300">Collections</Link>
                        <Link href="/" className="underline underline-offset-52 decoration-transparent decoration-6 hover:decoration-orange transition duration-300">Men</Link>
                        <Link href="/" className="underline underline-offset-52 decoration-transparent decoration-6 hover:decoration-orange transition duration-300">Women</Link>
                        <Link href="/" className="underline underline-offset-52 decoration-transparent decoration-6 hover:decoration-orange transition duration-300">About</Link>
                        <Link href="/" className="underline underline-offset-52 decoration-transparent decoration-6 hover:decoration-orange transition duration-300">Contact</Link>
                    </nav>
                </div>
                <div className="flex justify-end items-center gap-3 md:gap-8">
                    <button
                        title="shoppingCartIcon"
                        className="relative size-7 cursor-pointer"
                        onClick={(e) => {
                            setShowCart(prev => !prev)
                            e.stopPropagation()
                        }}
                    >
                        <CartIcon showCart={showCart} />
                        <div className={`${numOfItemsInCart > 0 ? "block" :"hidden"} rounded-2xl px-2 w-fit bg-orange text-white absolute -top-[2.5px] -right-1 text-[9px]`}>
                            {numOfItemsInCart}
                        </div>
                    </button>
                    <button
                        title="avatarIcon"
                        className="cursor-pointer size-7 md:size-12 relative"
                    >
                        <Image src={"/image-avatar.png"} alt="avatar" fill className="rounded-full hover:ring-2 ring-orange transition duration-350" />
                    </button>
                </div>
            </header>
            <div className="hidden md:block bg-grayish-blue h-[1] w-full"></div>
        </>
    )
}

type ICartIconProps = Pick<IHeaderProps,"showCart">

const CartIcon = ({ showCart }: ICartIconProps) => 
    <svg className={`${showCart ?  "text-black" : "text-[#69707D]"} hover:text-black transition duration-350`} width="22" height="20" xmlns="http://www.w3.org/2000/svg">
        <path 
            d="M20.925 3.641H3.863L3.61.816A.896.896 0 0 0 2.717 0H.897a.896.896 0 1 0 0 1.792h1l1.031 11.483c.073.828.52 1.726 1.291 2.336C2.83 17.385 4.099 20 6.359 20c1.875 0 3.197-1.87 2.554-3.642h4.905c-.642 1.77.677 3.642 2.555 3.642a2.72 2.72 0 0 0 2.717-2.717 2.72 2.72 0 0 0-2.717-2.717H6.365c-.681 0-1.274-.41-1.53-1.009l14.321-.842a.896.896 0 0 0 .817-.677l1.821-7.283a.897.897 0 0 0-.87-1.114ZM6.358 18.208a.926.926 0 0 1 0-1.85.926.926 0 0 1 0 1.85Zm10.015 0a.926.926 0 0 1 0-1.85.926.926 0 0 1 0 1.85Zm2.021-7.243-13.8.81-.57-6.341h15.753l-1.383 5.53Z" 
            fill="currentColor" 
            fillRule="nonzero"
        />
    </svg>