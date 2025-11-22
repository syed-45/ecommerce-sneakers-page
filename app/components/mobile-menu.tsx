import { JSX, Dispatch, SetStateAction } from "react";
import Image from "next/image";
import Link from "next/link";

interface IMenuProps {
    isMenuOpen: boolean
    setIsMenuOpen: Dispatch<SetStateAction<boolean>>     
}

export const MobileMenu = ({isMenuOpen, setIsMenuOpen}: IMenuProps):JSX.Element | null => {
    return (
        <div 
            className={`sm:hidden transition transition-discrete duration-400 ${isMenuOpen ? "block opacity-100 " : "hidden opacity-0 "} starting:opacity-0 h-dvh w-full bg-black/75 fixed top-0 left-0 flex`}
            onClick={() => setIsMenuOpen(false)}
        >
            <nav 
                className="w-full xs:w-7/10 bg-white h-full pl-8 flex flex-col gap-5" 
                onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                }}
            >
                <div className="h-15 mt-10 flex justify-start items-start">
                    <button
                        title="closeIcon"
                        className="relative size-5 cursor-pointer"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        <Image src={"/icon-close.svg"} alt="close" fill unoptimized />
                    </button>
                </div>
                <Link href="/" className="font-bold text-left">Collections</Link>
                <Link href="/" className="font-bold text-left">Men</Link>
                <Link href="/" className="font-bold text-left">Women</Link>
                <Link href="/" className="font-bold text-left">About</Link>
                <Link href="/" className="font-bold text-left">Contact</Link>
            </nav>
        </div>
    )
}